import React, { useEffect, useRef, useState } from "react";
import { FIRST_NAME } from "../data/site";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const INTRO_TEXT = `Hi, I'm ${FIRST_NAME}.`;
const STORAGE_KEY = "omjee_intro_seen";

export function shouldShowIntro(pathname) {
  if (typeof window === "undefined") return false;
  if (pathname !== "/") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== "1";
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors (private mode, blocked storage).
  }
}

const LoadingPage = ({ onLoadingComplete }) => {
  const [displayText, setDisplayText] = useState(INTRO_TEXT);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    markIntroSeen();

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setExiting(true);
      window.setTimeout(() => {
        onLoadingComplete?.();
      }, 260);
    };

    // Fast scramble (~800ms), then brief hold, total <= 1.5s.
    const startTime = performance.now();
    const scrambleDuration = 780;
    let rafId;

    const tick = (now) => {
      if (doneRef.current) return;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / scrambleDuration, 1);
      const revealedCount = Math.floor(progress * INTRO_TEXT.length);

      let next = "";
      for (let i = 0; i < INTRO_TEXT.length; i += 1) {
        const ch = INTRO_TEXT[i];
        if (i < revealedCount || ch === " " || ch === "," || ch === "'" || ch === ".") {
          next += ch;
        } else {
          next += CHARS[(i * 7 + Math.floor(elapsed / 40)) % CHARS.length];
        }
      }
      setDisplayText(next);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayText(INTRO_TEXT);
        window.setTimeout(finish, 320);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    // Hard cap at 1.45s so it never stalls.
    const maxTimer = window.setTimeout(finish, 1450);

    // Skip immediately on any key, click, scroll, or tap.
    const skip = () => finish();
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchstart", skip, { once: true, passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(maxTimer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, [onLoadingComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={INTRO_TEXT}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-void text-paper transition-opacity duration-300 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <p className="font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-none tracking-[-0.02em] text-paper">
        {displayText}
      </p>
      <span className="mt-6 font-code text-[10px] uppercase tracking-[0.24em] text-dust">
        Press any key or click to skip
      </span>
    </div>
  );
};

export default LoadingPage;
