import React, { lazy, Suspense } from "react";
import ScrollSvg from "../effects/ScrollCurveDivider.jsx";
import NeonMark from "../effects/NeonMark.jsx";
import { NEON } from "../../theme/palette";
import { FIRST_NAME } from "../../data/site";

const MarqueeGSAP = lazy(() => import("../effects/FrameworkMarquee.jsx"));

export default function About() {
  return (
    <section id="about" className="w-full bg-[#fcfaf0] text-black">
      <ScrollSvg />

      {/* Statement */}
      <div className="mx-auto flex min-h-[70vh] max-w-5xl items-center justify-center px-6 py-24 sm:px-10">
        <div className="space-y-8 text-center">
          <p className="font-inter text-2xl font-medium leading-snug text-gray-800 sm:text-4xl sm:leading-relaxed">
            I&apos;m {FIRST_NAME}, an engineering student building{" "}
            <NeonMark color={NEON.magenta}>LLM apps</NeonMark>,{" "}
            <NeonMark color={NEON.cyan}>cloud infrastructure</NeonMark>, and{" "}
            <NeonMark color={NEON.ember}>client websites</NeonMark>.
          </p>
          <p className="mx-auto max-w-[52ch] font-inter text-base font-light leading-relaxed text-gray-600 sm:text-xl sm:leading-relaxed">
            Right now I&apos;m learning agentic AI and security while shipping practical
            web, AWS, and automation work.
          </p>
        </div>
      </div>

      {/* Tech stack marquee */}
      <div className="pb-12">
        <p className="mb-8 px-6 text-center font-inter text-sm font-light text-gray-600 sm:mb-10 sm:text-lg">
          Core languages, frameworks &amp; tools I work with
        </p>
        <Suspense fallback={<div className="h-52 w-full" aria-hidden="true" />}>
          <MarqueeGSAP />
        </Suspense>
      </div>
    </section>
  );
}
