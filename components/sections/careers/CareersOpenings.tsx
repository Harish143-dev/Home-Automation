"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { EASE, DURATION, STAGGER } from "@/lib/animation.config";
import { scheduleScrollRefresh } from "@/lib/scrollRefresh";
import CareersApplicationForm from "./CareersApplicationForm";
import { MapPin, Briefcase, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { stripHtml } from "@/lib/utils";
import { CareerOpeningSkeleton } from "@/components/ui/skeleton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Opening {
  id: string | number;
  title: string;
  location: string;
  experience: string;
  type: string;
  description: string;
  isActive?: boolean;
}

const STATIC_OPENINGS = [
  {
    id: "sales-head",
    title: "Sales Head",
    location: "New Delhi, India",
    experience: "5+ Years",
    type: "Full Time",
    description: "We are looking for a strategic leader to drive our business growth and manage client relationships. In this role, you will lead the sales team, identify market opportunities, and oversee commercial strategies for our high-end automation solutions.",
  },
  {
    id: "service-engineer",
    title: "Service Engineer",
    location: "New Delhi, India",
    experience: "2-4 Years",
    type: "Full Time",
    description: "We are seeking a technical professional to manage system maintenance, troubleshooting, and support. In this role, you will work closely with clients to resolve technical issues and ensure the optimal performance of our integrated automation setups.",
  }
];

type OpeningsState = { status: "loading" | "unavailable" } | { status: "ready"; jobs: Opening[] };

export default function CareersOpenings() {
  const [position, setPosition] = useState("");

  return (
    <>
      <OpenPositions onApply={setPosition} />
      <CareersApplicationForm position={position} onPositionChange={setPosition} />
    </>
  );
}

function OpenPositions({ onApply }: { onApply: (position: string) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [openings, setOpenings] = useState<OpeningsState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const liveJobs = openings.status === "ready" ? openings.jobs : [];
  const showFallback = openings.status !== "loading" && liveJobs.length === 0;
  const jobs = showFallback ? STATIC_OPENINGS : liveJobs;

  useEffect(() => {
    const controller = new AbortController();
    void apiFetch<Opening[]>("/careers", { signal: controller.signal }).then(({ ok, data }) => {
      if (controller.signal.aborted) return;
      if (!ok || !Array.isArray(data?.data)) {
        setOpenings({ status: "unavailable" });
        return;
      }
      setOpenings({ status: "ready", jobs: data.data.filter((job) => job.isActive !== false) });
    });
    return () => controller.abort();
  }, [attempt]);

  const prefersReducedMotion = useReducedMotion();
  const { isReady } = useBreakpoint();

  useGSAP(() => {
    if (!isReady || prefersReducedMotion || !sectionRef.current || !listRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        onRefresh: () => scheduleScrollRefresh(),
      }
    });

    // Animate Header Elements
    const headerElements = gsap.utils.toArray(".co-header-el", headerRef.current);
    tl.fromTo(headerElements,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: DURATION.normal,
        stagger: STAGGER.reveal,
        ease: EASE.reveal,
      }
    );

    // Fade up mobile controls if visible
    const mobileControls = document.querySelector(".co-mobile-controls");
    if (mobileControls) {
      tl.fromTo(mobileControls,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: DURATION.normal, ease: EASE.reveal },
        "-=0.4"
      );
    }

  }, { scope: sectionRef, dependencies: [isReady, prefersReducedMotion] });

  const scrollNext = () => {
    if (listRef.current) {
      listRef.current.scrollBy({ left: 380, behavior: 'smooth' });
    }
  };

  const scrollPrev = () => {
    if (listRef.current) {
      listRef.current.scrollBy({ left: -380, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="open-positions"
      ref={sectionRef}
      className="py-16 md:py-24 relative w-full bg-background overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-16 lg:px-24">
        {/* Header Section with Navigation Buttons */}
        <div ref={headerRef} className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h5 className="co-header-el text-accent mb-4!">
              Openings
            </h5>
            <h2 className=" co-header-el text-foreground">
              Current Openings
            </h2>
            <p className="co-header-el text-sm sm:text-base md:text-lg text-muted font-light leading-relaxed mt-4">
              Explore opportunities to become part of the Anusha team. We are always looking for passionate individuals to drive innovation.
            </p>
          </div>

          {/* Slider Navigation Controls (Desktop) */}
          {jobs.length > 1 && <div className="co-header-el hidden md:flex items-center gap-4 shrink-0 pb-2">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 shadow-sm bg-white"
              aria-label="Previous job"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 shadow-sm bg-white"
              aria-label="Next job"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>}
        </div>
      </div>

      {/* Job Listings Slider (Full bleed right side) */}
      <div className="w-full relative pl-5 sm:pl-8 md:pl-16 lg:pl-24 xl:pl-[calc(50vw-36rem)]">
        {openings.status === "unavailable" && (
          <div className="mb-5 w-full max-w-xl rounded-2xl border border-border bg-panel p-6">
            <p role="status">We couldn’t load current openings. You can retry or send a general application.</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <button type="button" className="min-h-11 font-semibold text-accent underline underline-offset-4" onClick={() => {
                setOpenings({ status: "loading" });
                setAttempt((previous) => previous + 1);
              }}>Retry openings</button>
              <Link href="#application-form" className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">General application</Link>
            </div>
          </div>
        )}
        {openings.status === "ready" && showFallback && (
          <p role="status" className="mb-5 w-full max-w-xl rounded-2xl border border-border bg-panel p-6">
            There are no openings right now. You can still <Link href="#application-form" className="font-semibold text-accent underline underline-offset-4">send a general application</Link>.
          </p>
        )}
        <div
          ref={listRef}
          role={showFallback ? "group" : undefined}
          aria-label={showFallback ? "Previously listed roles" : undefined}
          className="flex gap-6 md:gap-8 w-full overflow-x-auto snap-x snap-mandatory pb-8 pr-5 sm:pr-8 md:pr-16 lg:pr-24 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {openings.status === "loading" ? (
            Array.from({ length: 3 }).map((_, i) => (
              <CareerOpeningSkeleton key={i} />
            ))
          ) : (
            jobs.map((job) => (
              <div
                key={job.id}
                className="co-card snap-start group relative bg-white rounded-2xl p-8 border border-border shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col w-[85vw] sm:w-[320px] md:w-95 shrink-0 min-h-100"
              >
                <div className="flex-1">
                  <h3 className=" text-foreground mb-6">
                    {job.title}
                  </h3>

                  <div className="flex flex-col gap-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-muted">
                      <MapPin className="w-4 h-4 text-accent/70 shrink-0" />
                      <span className="font-light">{job.location || "New Delhi, India"}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted">
                      <Briefcase className="w-4 h-4 text-accent/70 shrink-0" />
                      <span className="font-light">{job.experience || "Open Opportunity"}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted">
                      <Clock className="w-4 h-4 text-accent/70 shrink-0" />
                      <span className="font-light">{job.type || "Full Time"}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted font-light leading-relaxed line-clamp-3">
                    {stripHtml(job.description)}
                  </p>
                </div>

                <div className="pt-6 border-t border-border mt-6">
                  <Link href="#application-form" onClick={() => onApply(job.title)} className="flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-6 py-3 font-semibold text-white">
                    Apply Now
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Mobile Controls below slider */}
      {jobs.length > 1 && <div className="co-mobile-controls flex md:hidden items-center justify-center gap-4 mt-4 px-5">
        <button
          onClick={scrollPrev}
          aria-label="Previous job"
          className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 shadow-sm bg-white"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={scrollNext}
          aria-label="Next job"
          className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 shadow-sm bg-white"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>}
    </section>
  );
}
