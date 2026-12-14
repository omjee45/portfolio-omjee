import { useEffect, useRef } from "react";

const TRAIL_COUNT = 12;
const BASE_SIZE = 16;
const DECAY = 0.85;
const LERP_MAIN = 0.6;
const LERP_TAIL = 0.5;
const MAX_SEGMENT_DISTANCE = 5;
const SPEED_THRESHOLD = 0.5;
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary';

export default function FollowCursor() {
  const wrapperRef = useRef(null);
  const mainRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const canHover = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return undefined;

    // Inject cursor: none only while mounted on "/" with fine pointer
    const style = document.createElement("style");
    style.setAttribute("data-follow-cursor", "true");
    style.textContent = "* { cursor: none !important; }";
    document.head.appendChild(style);

    const target = { x: -100, y: -100 };
    const lastTarget = { x: -100, y: -100 };
    const cursor = { x: -100, y: -100 };
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }));

    let rafId = null;
    let isVisible = false;
    let isHovering = false;
    let isHiddenTab = document.hidden;

    const setVisibility = (show) => {
      isVisible = show;
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = show ? "1" : "0";
      }
    };

    const setScale = (hovering) => {
      if (isHovering === hovering) return;
      isHovering = hovering;
      if (mainRef.current) {
        mainRef.current.style.width = `${hovering ? BASE_SIZE * 2 : BASE_SIZE}px`;
        mainRef.current.style.height = `${hovering ? BASE_SIZE * 2 : BASE_SIZE}px`;
      }
    };

    const updateTransforms = () => {
      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%)`;
      }
      for (let i = 0; i < TRAIL_COUNT; i += 1) {
        const node = trailRefs.current[i];
        if (node) {
          node.style.transform = `translate3d(${trail[i].x}px, ${trail[i].y}px, 0) translate(-50%, -50%)`;
        }
      }
    };

    const animate = () => {
      if (isHiddenTab) {
        rafId = null;
        return;
      }

      const speed = Math.hypot(target.x - lastTarget.x, target.y - lastTarget.y);
      lastTarget.x = target.x;
      lastTarget.y = target.y;

      cursor.x += (target.x - cursor.x) * LERP_MAIN;
      cursor.y += (target.y - cursor.y) * LERP_MAIN;

      if (speed < SPEED_THRESHOLD) {
        for (let i = 0; i < TRAIL_COUNT; i += 1) {
          trail[i].x += (cursor.x - trail[i].x) * 0.17;
          trail[i].y += (cursor.y - trail[i].y) * 0.17;
        }
      } else {
        trail[0].x += (cursor.x - trail[0].x) * LERP_TAIL;
        trail[0].y += (cursor.y - trail[0].y) * LERP_TAIL;

        for (let i = 1; i < TRAIL_COUNT; i += 1) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const dx = prev.x - curr.x;
          const dy = prev.y - curr.y;
          const dist = Math.hypot(dx, dy);

          if (dist > MAX_SEGMENT_DISTANCE) {
            const ratio = MAX_SEGMENT_DISTANCE / dist;
            curr.x = prev.x - dx * ratio;
            curr.y = prev.y - dy * ratio;
          } else {
            curr.x += dx * LERP_TAIL;
            curr.y += dy * LERP_TAIL;
          }
        }
      }

      updateTransforms();
      rafId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (rafId === null && !isHiddenTab) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!isVisible) setVisibility(true);

      const interactive = Boolean(e.target?.closest?.(INTERACTIVE_SELECTOR));
      setScale(interactive);
      startLoop();
    };

    const handleMouseLeave = () => {
      setVisibility(false);
    };

    const handleVisibilityChange = () => {
      isHiddenTab = document.hidden;
      if (isHiddenTab) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998] opacity-0 mix-blend-difference transition-opacity duration-150"
    >
      {/* Main 16px dot (grows ~2x over interactive elements) */}
      <div
        ref={mainRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-white will-change-transform"
        style={{
          width: BASE_SIZE,
          height: BASE_SIZE,
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
          transition: "width 150ms ease, height 150ms ease",
        }}
      />

      {/* Tail of 12 shrinking dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => {
        const size = BASE_SIZE * Math.pow(DECAY, i + 1);
        return (
          <div
            key={i}
            ref={(el) => {
              trailRefs.current[i] = el;
            }}
            className="pointer-events-none fixed left-0 top-0 rounded-full bg-white will-change-transform"
            style={{
              width: size,
              height: size,
              opacity: 1 - i / TRAIL_COUNT,
              transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
            }}
          />
        );
      })}
    </div>
  );
}
