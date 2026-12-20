'use client';

import React, { useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap, useGSAP } from '../../../lib/gsapSetup';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

/* ─── Logo SVG (clean, solid) ─────────────────────────── */

function LogoMark({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Circular Loading Animation */}
      <svg
        className="intro-loading-circle absolute"
        width="240"
        height="240"
        viewBox="0 0 240 240"
      >
        <circle
          cx="120"
          cy="120"
          r="114"
          fill="none"
          stroke="rgba(140,24,23,0.2)"
          strokeWidth="4"
        />
        <circle
          className="loading-progress"
          cx="120"
          cy="120"
          r="114"
          fill="none"
          stroke="#8c1817"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="716.28"
          strokeDashoffset="716.28"
          transform="rotate(-90 120 120)"
        />
      </svg>

      <img
        className="intro-logo relative"
        src="/logo.svg"
        alt="Logo"
        style={{ height: '48px', width: 'auto' }}
      />
    </div>
  );
}

/* ─── Main Component ──────────────────────────────────── */

export function BrandIntro() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [shouldShow, setShouldShow] = React.useState(false);

  React.useEffect(() => {
    let hasPlayed = false;
    try {
      hasPlayed = sessionStorage.getItem('brandIntroPlayed') === 'true';
    } catch {
      // The animation can still play if browser storage is unavailable.
    }
    const skip = hasPlayed || prefersReducedMotion;
    const timer = window.setTimeout(() => {
      setShouldShow(!skip);
      if (skip) window.dispatchEvent(new CustomEvent('introComplete'));
    }, skip ? 100 : 0);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay || !shouldShow || prefersReducedMotion) return;

      const rootStyle = document.documentElement.style;
      const bodyStyle = document.body.style;
      const rootOverflow = rootStyle.overflow;
      const bodyOverflow = bodyStyle.overflow;
      rootStyle.overflow = 'hidden';
      bodyStyle.overflow = 'hidden';

      let scrollLocked = true;
      const unlockScroll = () => {
        if (!scrollLocked) return;
        scrollLocked = false;
        rootStyle.overflow = rootOverflow;
        bodyStyle.overflow = bodyOverflow;
      };

      const logoImg = overlay.querySelector('.intro-logo');
      const contentGroup = overlay.querySelector('.intro-content');
      const curtain = overlay.querySelector('.intro-curtain');
      const loadingProgress = overlay.querySelector('.loading-progress');
      const loadingCircle = overlay.querySelector('.intro-loading-circle');

      gsap.set(logoImg, { opacity: 0, scale: 0.95 });
      gsap.set(contentGroup, { opacity: 1 });
      gsap.set(loadingProgress, { strokeDashoffset: 716.28 });

      const finish = () => {
        window.clearTimeout(safetyTimer);
        unlockScroll();
        try {
          sessionStorage.setItem('brandIntroPlayed', 'true');
        } catch {
          // Unavailable storage should never block the hero.
        }
        setShouldShow(false);
      };
      const tl = gsap.timeline({ onComplete: finish });
      const safetyTimer = window.setTimeout(() => {
        tl.kill();
        finish();
      }, 8000);

      /* ═══════════════════════════════════════════════
         IN — Logo Fade & Loader (0s → 2.4s)
         ═══════════════════════════════════════════════ */

      // Logo fade in
      tl.to(
        logoImg,
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power2.out',
        },
        0.3
      );

      // Circle loading animation
      tl.to(
        loadingProgress,
        {
          strokeDashoffset: 0,
          duration: 2.0,
          ease: 'power2.inOut',
        },
        0.5
      );

      // Spin the circle
      tl.to(
        loadingCircle,
        {
          rotation: 444,
          duration: 3.7,
          ease: 'linear',
        },
        0
      );

      /* ═══════════════════════════════════════════════
         HOLD — Brief pause to register the brand (2.4s → 2.8s)
         ═══════════════════════════════════════════════ */

      tl.addLabel('hold', 2.8);

      /* ═══════════════════════════════════════════════
         OUT — Hero Reveal Transition (2.8s → 4.4s)
         ═══════════════════════════════════════════════ */

      // Fade out content group first
      tl.to(
        contentGroup,
        {
          opacity: 0,
          scale: 0.97,
          duration: 0.5,
          ease: 'power2.in',
        },
        3.2
      );

      // Curtain shrinks upward revealing hero
      tl.to(
        curtain,
        {
          height: '0%',
          ease: 'power3.inOut',
          duration: 1.0,
        },
        3.4
      );

      // Simultaneously round the bottom edge as it retracts
      tl.to(
        curtain,
        {
          borderBottomLeftRadius: '10vw',
          borderBottomRightRadius: '10vw',
          ease: 'power2.inOut',
          duration: 0.8,
        },
        3.4
      );

      // Signal hero section to begin its entrance while curtain is still lifting
      tl.call(() => {
        window.dispatchEvent(new CustomEvent('introComplete'));
      }, [], 3.6);

      // Final cleanup
      tl.set(overlay, { display: 'none', pointerEvents: 'none' }, 4.6);

      return () => {
        clearTimeout(safetyTimer);
        unlockScroll();
      };
    },
    { scope: overlayRef, dependencies: [prefersReducedMotion, shouldShow], revertOnUpdate: true }
  );

  if (!shouldShow || prefersReducedMotion) return null;

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[10000001] overflow-hidden"
      data-lenis-prevent
      style={{ touchAction: 'none' }}
      aria-hidden="true"
    >
      {/* Curtain — the surface that retracts upward to reveal hero */}
      <div
        className="intro-curtain absolute inset-0 z-[1]"
        style={{
          height: '100%',
          backgroundColor: '#F1EBD9',
          borderBottomLeftRadius: '0px',
          borderBottomRightRadius: '0px',
          transformOrigin: 'top center',
          boxShadow: '0 20px 40px rgba(59, 68, 52, 0.08)',
        }}
      />

      {/* Centered content */}
      <div className="intro-content relative z-[5] flex h-full w-full flex-col items-center justify-center">
        {/* Logo */}
        <LogoMark />
      </div>
    </div>,
    document.body,
  );
}
