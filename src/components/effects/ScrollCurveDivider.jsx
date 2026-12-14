import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ScrollSvg() {
  const pathRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (reducedMotion()) {
      pathRef.current?.setAttribute(
        "d",
        "M 0 50 Q 50 -20 100 50 L 100 100 L 0 100 Z"
      );
      return undefined;
    }

    const curve = { cY: 50 };

    const tween = gsap.to(curve, {
      cY: -70,
      ease: "none",
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: "top bottom",
        end: "top center",
        scrub: true,
      },
      onUpdate: () => {
        pathRef.current?.setAttribute(
          "d",
          `M 0 50 Q 50 ${curve.cY} 100 50 L 100 100 L 0 100 Z`
        );
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div ref={wrapperRef} aria-hidden="true" className="w-full overflow-hidden bg-void">
      <svg
        className="block h-28 w-full sm:h-36"
        viewBox="0 -80 100 180"
        preserveAspectRatio="none"
      >
        <rect x="0" y="-80" width="100" height="180" fill="#0b0a09" />
        <path
          ref={pathRef}
          d="M 0 50 Q 50 50 100 50 L 100 100 L 0 100 Z"
          fill="#fcfaf0"
        />
      </svg>
    </div>
  );
}
