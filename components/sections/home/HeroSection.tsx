"use client";

import NextImage from "next/image";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { Button } from "../../ui/button";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { gsap, SplitText, useGSAP } from "../../../lib/gsapSetup";
import { scheduleScrollRefresh } from "../../../lib/scrollRefresh";

const SCROLL_DESCRIPTIONS = [
  "Homes. Hotels. Offices.",
  "Lights. Shades. AV. Security. Wifi.",
  "25 years of Expertise.",
];
const FRAME_PATHS = [...Array.from({ length: 45 }, (_, index) => index * 4 + 1), 180]
  .map((number) => `/heroFrames/${String(number).padStart(4, "0")}.webp`);
const FRAME_COUNT = FRAME_PATHS.length;

/**
 * Draws an image onto the canvas using "object-fit: cover" math.
 * Uses explicit logical width/height instead of canvas.clientWidth
 * to avoid stale dimension reads after a resize event.
 */
function drawCoverImage(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  logicalWidth: number,
  logicalHeight: number,
) {
  const { naturalWidth, naturalHeight } = image;
  if (!logicalWidth || !logicalHeight || !naturalWidth || !naturalHeight) {
    return;
  }

  const scale = Math.max(
    logicalWidth / naturalWidth,
    logicalHeight / naturalHeight,
  );
  const drawWidth = naturalWidth * scale;
  const drawHeight = naturalHeight * scale;
  const offsetX = (logicalWidth - drawWidth) / 2;
  const offsetY = (logicalHeight - drawHeight) / 2;

  context.clearRect(0, 0, logicalWidth, logicalHeight);
  context.imageSmoothingEnabled = true;
  context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

function loadFrameImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image();
    image.onload = async () => {
      // Decode image off main thread before resolving, preventing drawImage stutters
      try { await image.decode(); } catch { /* Drawing can still succeed after an interrupted decode. */ }
      resolve(image);
    };
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  /** Ref for the large reveal text shown during the accent background phase */
  const revealTextRef = useRef<HTMLParagraphElement>(null);

  const [isFirstFrameReady, setIsFirstFrameReady] = useState(false);
  const { isMobile, isReady } = useBreakpoint();
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const canvas = canvasRef.current;
      const frame = frameRef.current;

      if (
        !section ||
        !canvas ||
        !frame ||
        isMobile ||
        !isReady ||
        prefersReducedMotion
      ) {
        return;
      }

      const context = canvas.getContext("2d", { alpha: false });

      if (!context) {
        return;
      }

      section.dataset.scrollAnimated = "true";
      setIsFirstFrameReady(false);
      const frameState = { index: 0 };
      // Pre-allocate the full frames array so there are no sparse gaps
      const images: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
      const loadedFrames = new Set<number>();
      // Cached logical canvas dimensions — avoids stale clientWidth reads
      const canvasDims = { w: 0, h: 0 };

      let active = true;
      let currentFrame = -1;
      let mainTl: gsap.core.Timeline | null = null;
      let firstFrameResolved = false;
      let resizeTimeout: number | undefined;
      let nextSection: HTMLElement | null = null;

      const getNearestLoadedFrame = (frameIndex: number) => {
        if (loadedFrames.has(frameIndex)) return frameIndex;

        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const previous = frameIndex - offset;
          const next = frameIndex + offset;

          if (previous >= 0 && loadedFrames.has(previous)) return previous;
          if (next < FRAME_COUNT && loadedFrames.has(next)) return next;
        }

        return -1;
      };

      const resizeCanvas = () => {
        // Cap DPR at 1.5 to prevent massive 4K/Retina canvas rendering which kills performance
        const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = window.innerWidth;
        const height = window.innerHeight;

        canvas.width = Math.round(width * devicePixelRatio);
        canvas.height = Math.round(height * devicePixelRatio);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

        // Cache the logical (CSS) dimensions for drawCoverImage
        canvasDims.w = width;
        canvasDims.h = height;

        const nearestFrame = getNearestLoadedFrame(
          Math.round(frameState.index),
        );
        const image = nearestFrame >= 0 ? images[nearestFrame] : null;
        if (image?.complete) {
          drawCoverImage(context, image, canvasDims.w, canvasDims.h);
        }
      };

      let requestedFrame = 0;
      const renderFrame = (frameIndex: number) => {
        requestedFrame = frameIndex;
        const nextFrame = Math.max(0, Math.min(frameIndex, FRAME_COUNT - 1));
        if (currentFrame === nextFrame) return;

        const loadedFrame = getNearestLoadedFrame(nextFrame);
        if (loadedFrame < 0 || currentFrame === loadedFrame) return;

        const image = images[loadedFrame];
        if (!image?.complete) return;

        currentFrame = loadedFrame;
        drawCoverImage(context, image, canvasDims.w, canvasDims.h);

        if (!firstFrameResolved) {
          firstFrameResolved = true;
          setIsFirstFrameReady(true);
        }
      };

      const split = window.scrollY <= 1 && h1Ref.current
        ? new SplitText(h1Ref.current, { type: "words" })
        : null;
      if (split?.words.length) {
        gsap.from(split.words, { y: 24, opacity: 0.65, stagger: 0.04, duration: 0.8, ease: "power3.out" });
      }

      const initAnimations = () => {
        // ── Scoped Element Queries ──
        // All DOM lookups are scoped to `section` to prevent cross-component conflicts
        const heroForeground = section.querySelector('.hero-foreground') as HTMLElement;
        const heroScrollCopy = section.querySelector('.hero-scroll-copy') as HTMLElement;
        const heroRevealBg = section.querySelector('.hero-reveal-bg') as HTMLElement;
        const scrollDescriptions = gsap.utils.toArray(
          ".hero-scroll-desc",
          section,
        ) as HTMLParagraphElement[];

        // Ensure the next section overlaps the pinned HeroSection by forcing its z-index above the pin-spacer
        nextSection = section.nextElementSibling as HTMLElement | null;
        if (nextSection) {
          gsap.set(nextSection, { position: "relative", zIndex: 20 });
        }

        // Set initial states for the scroll-driven timeline
        gsap.set(frame, {
          height: "85%",
          borderBottomLeftRadius: "10vw",
          borderBottomRightRadius: "10vw",
        });
        // Hide reveal text (shown later during the accent background phase)
        gsap.set(revealTextRef.current, { opacity: 0, y: "20vh" });
        gsap.set(heroScrollCopy, { opacity: 0 });
        gsap.set(scrollDescriptions, { opacity: 0, y: 24 });

        // Scroll distance +=1500% (15x viewport height) for a cinematic, slow-paced scrub
        mainTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=1500%",
            pin: true,
            scrub: 0.8, // Reduced from 2 to 0.8 for tighter, more responsive tracking
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (trigger) => {
              if (trigger.progress <= 0) {
                frameState.index = 0;
                renderFrame(0);
              }
            },
            onLeaveBack: () => {
              frameState.index = 0;
              renderFrame(0);
            },
          },
        });
        const timeline = mainTl;

        // 1. Scrub through the video frames over the cinematic hero scroll
        timeline.to(
          frameState,
          {
            index: FRAME_COUNT - 1,
            ease: "none",
            duration: 0.94,
            onUpdate: () => renderFrame(Math.round(frameState.index)),
          },
          0,
        );

        // 2. Expand the rounded video container to fullscreen
        timeline.to(
          frame,
          {
            height: "100%",
            borderBottomLeftRadius: "0px",
            borderBottomRightRadius: "0px",
            ease: "power1.inOut",
            duration: 0.3,
          },
          0,
        );

        // 3. Fade out the foreground content (headline, description, CTAs) as user scrolls
        timeline.to(
          heroForeground,
          {
            y: -50,
            autoAlpha: 0,
            ease: "power2.in",
            duration: 0.2,
          },
          0,
        );

        // 4. Show the rotating scroll descriptions over the fullscreen video
        timeline.to(
          heroScrollCopy,
          {
            opacity: 1,
            ease: "power2.out",
            duration: 0.08,
          },
          0.22,
        );

        // Cycle through each description with staggered fade-in / fade-out
        scrollDescriptions.forEach((description, index) => {
          const start = 0.26 + index * 0.18;

          timeline.to(
            description,
            {
              opacity: 1,
              y: 0,
              ease: "power2.out",
              duration: 0.09,
            },
            start,
          );

          timeline.to(
            description,
            {
              opacity: 0,
              y: -18,
              ease: "power2.in",
              duration: 0.07,
            },
            start + 0.14,
          );
        });

        // Hide scroll descriptions container
        timeline.to(
          heroScrollCopy,
          {
            opacity: 0,
            ease: "power2.in",
            duration: 0.06,
          },
          0.82,
        );

        // 5. Shrink video to top 40% and round bottom edges — reveals accent background beneath
        timeline.to(
          frame,
          {
            height: "40%",
            borderBottomLeftRadius: "15vw",
            borderBottomRightRadius: "15vw",
            ease: "none",
            duration: 0.08,
          },
          0.88,
        );

        // 6. Fade in the reveal text on the accent (crimson) background as video reveals it
        timeline.to(
          revealTextRef.current,
          {
            opacity: 1,
            ease: "power2.out",
            duration: 0.04,
          },
          0.92,
        );

        // 7. Video container collapses fully upward and disappears EXACTLY as StatsSection natively slides up
        timeline.to(
          frame,
          {
            height: "0%",
            ease: "none",
            duration: 0.04,
          },
          0.96,
        );

        // Move reveal text upward to stay perfectly centered between the video and StatsSection
        timeline.to(
          revealTextRef.current,
          {
            y: "-30vh", // Moves from 70vh to 20vh
            ease: "none",
            duration: 0.04,
          },
          0.96,
        );

        // 9. Fade out the reveal text at the very end of the scroll sequence
        timeline.to(
          revealTextRef.current,
          {
            opacity: 0,
            ease: "power2.in",
            duration: 0.02,
          },
          0.98,
        );

        scheduleScrollRefresh();
      };

      async function storeFrame(index: number) {
        const image = await loadFrameImage(FRAME_PATHS[index]);
        if (!active || !image) return;
        images[index] = image;
        loadedFrames.add(index);
        renderFrame(requestedFrame);
      }

      async function loadFirstFrame() {
        const poster = posterRef.current;
        if (!poster) return;
        try {
          await poster.decode();
        } catch {
          return;
        }
        if (!active) return;
        images[0] = poster;
        loadedFrames.add(0);
        renderFrame(requestedFrame);
        scheduleScrollRefresh();
      }

      async function loadScrollFrames() {
        // Load key positions first so a fast scroll can span the whole sequence.
        const keyframes = [...Array.from({ length: 11 }, (_, index) => (index + 1) * 4), FRAME_COUNT - 1];
        await Promise.all(keyframes.map(storeFrame));
        for (let index = 1; active && index < FRAME_COUNT - 1; index += 1) {
          if (index % 4 !== 0) await storeFrame(index);
        }
      }

      resizeCanvas();
      initAnimations();
      void loadFirstFrame();
      window.addEventListener("scroll", loadScrollFrames, { once: true, passive: true });
      if (window.scrollY > 0) {
        window.removeEventListener("scroll", loadScrollFrames);
        void loadScrollFrames();
      }

      const handleResize = () => {
        if (resizeTimeout) window.clearTimeout(resizeTimeout);
        resizeTimeout = window.setTimeout(resizeCanvas, 100);
      };
      window.addEventListener("resize", handleResize);

      return () => {
        active = false;
        window.removeEventListener("scroll", loadScrollFrames);
        window.removeEventListener("resize", handleResize);
        delete section.dataset.scrollAnimated;
        if (resizeTimeout) window.clearTimeout(resizeTimeout);
        mainTl?.scrollTrigger?.kill();
        mainTl?.kill();
        split?.revert();
        if (nextSection) {
          gsap.set(nextSection, { clearProps: "zIndex,position" });
        }
      };
    },
    {
      scope: sectionRef,
      dependencies: [isMobile, isReady, prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative z-0 h-[100lvh] w-full overflow-hidden bg-background"
    >
      {/* 🎬 Video Frame Container — canvas-rendered image sequence with rounded bottom */}
      <div
        ref={frameRef}
        className="motion-layer absolute inset-x-0 top-0 z-[1] h-full w-full origin-top overflow-hidden transform-gpu motion-safe:md:h-[85%] motion-safe:md:rounded-b-[10vw]"
      >
        {/* Static first frame — visible while canvas loads, fades out once canvas is ready */}
        <NextImage
          ref={posterRef}
          src="/heroFrames/0001.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className={`object-cover absolute inset-0 z-0 transition-opacity duration-300 ${isFirstFrameReady ? "motion-safe:md:opacity-0" : ""}`}
          aria-hidden="true"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="motion-layer absolute inset-0 z-0 hidden h-full w-full transform-gpu object-cover motion-safe:md:block"
          style={{ opacity: isFirstFrameReady ? 1 : 0 }}
        />

        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
      </div>

      {/* 📝 Scroll Descriptions — cycled text overlays during the fullscreen video phase */}
      <div aria-hidden="true" className="hero-scroll-copy pointer-events-none absolute inset-0 z-[8] hidden items-end justify-end px-5 pb-[14vh] opacity-0 sm:px-8 md:px-16 lg:px-24 motion-safe:md:flex">
        <div className="relative min-h-[7rem] w-full max-w-xl text-right">
          {SCROLL_DESCRIPTIONS.map((text, index) => (
            <p
              key={text}
              className="hero-scroll-desc absolute inset-x-0 bottom-0 text-[clamp(1.1rem,2.5vw,2.5rem)] font-light leading-[1.2] tracking-wide text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
            >
              <span className="tracking-[0.3em] text-xs sm:text-sm md:text-base mb-6 block text-white/50">
                0{index + 1} / 03
              </span>
              {text}
            </p>
          ))}
        </div>
      </div>

      {/* 🎨 Accent Reveal Background — sits behind the video, exposed when video shrinks/vanishes */}
      <div aria-hidden="true" className="hero-reveal-bg absolute inset-0 z-[0] flex flex-col items-center justify-center pointer-events-none bg-accent">
        <p
          ref={revealTextRef}
          className="text-white text-[1.2rem] sm:text-[1.5rem] md:text-[2rem] lg:text-[2.8rem] font-light tracking-wider leading-[1.3] opacity-0 text-center max-w-5xl px-4"
        >
          The Future of spaces is here
        </p>
      </div>

      {/* 💎 Foreground Content — headline, description, and CTA buttons */}
      <div className="hero-foreground pointer-events-none absolute inset-x-0 bottom-12 z-[10] flex flex-col items-start px-4 sm:px-5 md:px-20 lg:px-32 motion-safe:md:bottom-[22%]">
        {/* Headline & Actions */}
        <div className="flex max-w-2xl flex-col items-start gap-4 sm:gap-6 md:gap-10">
          <h1
            ref={h1Ref}
            className="text-balance text-white"
          >
            Intelligent Spaces <br />
            Intelligent Integration
          </h1>

          <div className="pointer-events-auto flex flex-col items-start gap-2.5 sm:flex-row sm:items-center md:gap-4">
            <Button variant="interactive" size="lg" nativeButton={false} render={<Link href="/contact" prefetch={false} />}>
              Book a Consultation
            </Button>
            <Button variant="shiny" size="lg" nativeButton={false} render={<Link href="/projects" prefetch={false} />}>
              Explore Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
