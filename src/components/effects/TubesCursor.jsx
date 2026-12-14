import { useEffect, useRef } from "react";

const TUBES_CDN_URL =
  "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js";

export default function TubesCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const isFinePointer = window.matchMedia?.("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return undefined;

    let app = null;
    let cancelled = false;
    let started = false;
    let idleId = null;
    let timeoutId = null;

    const disposeApp = () => {
      if (app) {
        try {
          app.dispose?.();
        } catch {
          // Ignore disposal errors from third-party script.
        }
        app = null;
      }
    };

    const loadCursor = async () => {
      if (started || cancelled || !canvasRef.current) return;
      started = true;

      try {
        const module = await import(/* @vite-ignore */ TUBES_CDN_URL);
        const InitTubes = module?.default;
        if (cancelled || !InitTubes || !canvasRef.current) return;

        app = InitTubes(canvasRef.current, {
          tubes: {
            colors: ["#f967fb", "#53bc28", "#6958d5"],
            lights: {
              intensity: 180,
              colors: ["#83f36e", "#fe8a2e", "#ff008a", "#60aed5"],
            },
          },
        });

        if (cancelled) {
          disposeApp();
          return;
        }

        if (app?.three) {
          app.three.minPixelRatio = 1;
          app.three.maxPixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
          app.three.resize();
        }
      } catch {
        // Blocked CDN or WebGL unavailable: fail silently so the hero stays intact.
        disposeApp();
      }
    };

    const scheduleLoad = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(loadCursor, { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(loadCursor, 600);
      }
    };

    const onFirstInteraction = () => {
      loadCursor();
    };

    scheduleLoad();
    window.addEventListener("pointermove", onFirstInteraction, { once: true, passive: true });
    window.addEventListener("keydown", onFirstInteraction, { once: true });

    return () => {
      cancelled = true;
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      window.removeEventListener("pointermove", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
      disposeApp();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
