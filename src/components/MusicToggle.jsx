import React, { useEffect, useRef, useState } from "react";
import bgMusic from "../assets/music/bg_music.mp3";

const STORAGE_KEY = "omjee_music_paused";

function readPausedPref() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writePausedPref(paused) {
  try {
    if (paused) {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors (private mode, blocked storage).
  }
}

export default function MusicToggle() {
  const audioRef = useRef(null);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const userPausedRef = useRef(readPausedPref());
  const unmountingRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    unmountingRef.current = false;
    audio.volume = 0.3;

    let gestureListenersAttached = false;
    let retryTimer = null;
    let visibleRetryListener = null;

    const safePlay = () => {
      if (userPausedRef.current || unmountingRef.current || !audioRef.current) return;
      try {
        const promise = audioRef.current.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {
            // Autoplay or resume blocked — fail silently.
          });
        }
      } catch {
        // Ignore synchronous playback errors.
      }
    };

    const clearSafetyNet = () => {
      if (retryTimer !== null) {
        window.clearTimeout(retryTimer);
        retryTimer = null;
      }
      if (visibleRetryListener) {
        document.removeEventListener("visibilitychange", visibleRetryListener);
        visibleRetryListener = null;
      }
    };

    const removeGestureListeners = () => {
      if (!gestureListenersAttached) return;
      gestureListenersAttached = false;
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
    };

    const handleFirstGesture = (e) => {
      if (e.target?.closest?.("[data-music-toggle]")) {
        removeGestureListeners();
        return;
      }
      removeGestureListeners();
      if (!userPausedRef.current) {
        safePlay();
      }
    };

    const attachGestureListeners = () => {
      if (gestureListenersAttached || userPausedRef.current) return;
      gestureListenersAttached = true;
      window.addEventListener("pointerdown", handleFirstGesture, { once: true, passive: true });
      window.addEventListener("keydown", handleFirstGesture, { once: true });
      window.addEventListener("touchstart", handleFirstGesture, { once: true, passive: true });
    };

    const handleAudioPlay = () => {
      clearSafetyNet();
      removeGestureListeners();
      setIsAudioOn(true);
      if ("mediaSession" in navigator) {
        navigator.mediaSession.playbackState = "playing";
      }
    };

    const handleAudioPause = () => {
      setIsAudioOn(false);
      if ("mediaSession" in navigator) {
        navigator.mediaSession.playbackState = "paused";
      }

      // Safety net: if the browser paused playback while the visitor did NOT pause it,
      // retry briefly and once more when the tab becomes visible.
      if (!userPausedRef.current && !unmountingRef.current) {
        clearSafetyNet();
        retryTimer = window.setTimeout(() => {
          retryTimer = null;
          safePlay();
        }, 250);

        visibleRetryListener = () => {
          if (!document.hidden && !userPausedRef.current && !unmountingRef.current) {
            document.removeEventListener("visibilitychange", visibleRetryListener);
            visibleRetryListener = null;
            safePlay();
          }
        };
        document.addEventListener("visibilitychange", visibleRetryListener);
      }
    };

    audio.addEventListener("play", handleAudioPlay);
    audio.addEventListener("pause", handleAudioPause);

    // Media Session API for OS / lock-screen controls
    if ("mediaSession" in navigator) {
      try {
        if (typeof MediaMetadata !== "undefined") {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: "Omjee Kumar | Portfolio ambience",
            artist: "Omjee Kumar",
          });
        }
        navigator.mediaSession.setActionHandler("play", () => {
          userPausedRef.current = false;
          writePausedPref(false);
          safePlay();
        });
        navigator.mediaSession.setActionHandler("pause", () => {
          userPausedRef.current = true;
          writePausedPref(true);
          clearSafetyNet();
          audio.pause();
        });
      } catch {
        // Ignore Media Session errors on unsupported browsers.
      }
    }

    // Attempt initial autoplay unless visitor previously paused it
    if (!userPausedRef.current) {
      try {
        const promise = audio.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {
            attachGestureListeners();
          });
        }
      } catch {
        attachGestureListeners();
      }
    }

    return () => {
      unmountingRef.current = true;
      clearSafetyNet();
      removeGestureListeners();
      audio.removeEventListener("play", handleAudioPlay);
      audio.removeEventListener("pause", handleAudioPause);
      if ("mediaSession" in navigator) {
        try {
          navigator.mediaSession.setActionHandler("play", null);
          navigator.mediaSession.setActionHandler("pause", null);
        } catch {
          // Ignore cleanup errors.
        }
      }
      audio.pause();
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      writePausedPref(true);
      audio.pause();
    } else {
      userPausedRef.current = false;
      writePausedPref(false);
      try {
        const promise = audio.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {
            // Fail silently.
          });
        }
      } catch {
        // Ignore synchronous errors.
      }
    }
  };

  return (
    <>
      <button
        type="button"
        data-music-toggle
        onClick={toggleMusic}
        aria-pressed={isAudioOn}
        aria-label="Background music"
        className="fixed bottom-8 right-8 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-paper/30 bg-void/80 text-paper/80 backdrop-blur-sm transition hover:scale-105 hover:border-paper/60 hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f967fb]"
      >
        <svg
          width="28"
          height="12"
          viewBox="0 0 28 12"
          aria-hidden="true"
          className={`transition-opacity duration-300 ${
            isAudioOn ? "squiggle-anim opacity-100" : "opacity-40"
          }`}
        >
          <path
            d="M2 6 Q6 2, 10 6 T 18 6 T 26 6"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <audio ref={audioRef} src={bgMusic} loop preload="none" />
    </>
  );
}
