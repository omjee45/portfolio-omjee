import React, { lazy, Suspense, useEffect, useRef } from "react";
import gsap from "gsap";
import VerticalLineSVG from "../effects/VerticalLine";
import OkLogo from "../icons/OkLogo";
import GithubIcon from "../icons/GithubIcon";
import LinkedInIcon from "../icons/LinkedInIcon";
import { EMAIL, GITHUB, LINKEDIN, NAME, RESUME_URL, ROLE } from "../../data/site";

const TubesCursor = lazy(() => import("../effects/TubesCursor"));

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Hero = () => {
  const heroRef = useRef(null);
  const nameChars = NAME.split("");

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-name-char]",
        { y: 18, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        "[data-hero-meta]",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          delay: 0.25,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-void px-6 py-24 text-paper"
    >
      {/* Subtle warm ambient backdrop so hero looks strong even without TubesCursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 48%, rgba(249, 103, 251, 0.10) 0%, rgba(96, 174, 213, 0.06) 42%, rgba(11, 10, 9, 0) 75%)",
        }}
      />

      <Suspense fallback={null}>
        <TubesCursor />
      </Suspense>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Status pill */}
        <div
          data-hero-meta
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-paper/15 bg-carbon/80 px-4 py-1.5 font-code text-[11px] uppercase tracking-[0.18em] text-bone backdrop-blur-sm"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#83f36e] shadow-[0_0_8px_#83f36e]"
          />
          <span>Open to internships &amp; freelance</span>
        </div>

        {/* Name */}
        <h1
          id="name-container"
          aria-label={NAME}
          className="flex flex-wrap items-center justify-center font-display text-[clamp(3rem,10vw,7.75rem)] font-bold leading-[0.95] tracking-[-0.03em] text-paper drop-shadow-2xl"
        >
          {nameChars.map((char, idx) =>
            char === " " ? (
              <span key={idx} className="w-[0.3em]" aria-hidden="true" />
            ) : (
              <span key={idx} data-name-char aria-hidden="true" className="inline-block">
                {char}
              </span>
            )
          )}
        </h1>

        {/* Role */}
        <p
          data-hero-meta
          id="subtitle"
          className="mt-5 max-w-[46ch] font-inter text-base font-light leading-relaxed tracking-wide text-bone sm:text-xl"
        >
          {ROLE}
        </p>

        {/* Resume CTA */}
        <div data-hero-meta className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[2px] border border-paper/35 bg-carbon/70 px-5 py-2.5 font-code text-[11px] uppercase tracking-[0.2em] text-paper transition-colors hover:border-paper hover:bg-paper hover:text-void focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f967fb]"
          >
            <span>Resume</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-[2px] border border-paper/15 px-5 py-2.5 font-code text-[11px] uppercase tracking-[0.2em] text-bone transition-colors hover:border-paper/45 hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#60aed5]"
          >
            <span>Selected work</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* Initials wordmark top-left */}
      <a
        href="#hero"
        aria-label={`${NAME} home`}
        className="absolute left-4 top-4 z-20 p-2 text-paper transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f967fb]"
      >
        <OkLogo className="h-9 w-9" />
      </a>

      {/* Vertical line rail */}
      <div aria-hidden="true" className="absolute bottom-52 left-7 top-16 z-10 hidden sm:block">
        <VerticalLineSVG className="h-full w-auto" />
      </div>

      {/* Social Links - Left Rail (GH / IN / MAIL) */}
      <nav
        aria-label="Social links"
        className="absolute bottom-6 left-4 z-20 flex flex-row items-center gap-4 text-bone sm:bottom-8 sm:left-5 sm:flex-col sm:gap-5"
      >
        <a
          className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#60aed5]"
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <GithubIcon className="h-4 w-4" />
          <span className="sm:sr-only">GH</span>
        </a>
        <a
          className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#fe8a2e]"
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <LinkedInIcon className="h-4 w-4" />
          <span className="sm:sr-only">IN</span>
        </a>
        <a
          className="inline-flex items-center gap-1.5 font-code text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f967fb]"
          href={`mailto:${EMAIL}`}
          aria-label="Send email"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <span className="sm:sr-only">MAIL</span>
        </a>
      </nav>
    </section>
  );
};

export default Hero;
