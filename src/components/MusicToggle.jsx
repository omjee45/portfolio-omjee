import React, { useEffect, useRef, useState } from "react";
import bgMusic from "../assets/music/bg_music.mp3";

export default function MusicToggle() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Tracks user intent: true until user manually turns music off.
  const userPausedRef = useRef(false);
  const wasPlayingBeforeHideRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.3;
    let gestureListenersAttached = false;

    const removeGestureListeners = () => {
      if (!gestureListenersAttached) return;
      gestureListenersAttached = false;
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
    };

    const tryPlay = () => {
      if (userPausedRef.current || document.hidden || !audioRef.current) return;
      const promise = audioRef.current.play();
      if (promise && typeof promise.then === "function") {
        promise
          .then(() => {
            if (!userPausedRef.current) {
              setIsPlaying(true);
            }
            removeGestureListeners();
          })
          .catch(() => {
            // Autoplay blocked — wait silently for first user gesture.
            setIsPlaying(false);
            attachGestureListeners();
          });
      }
    };

    const handleFirstGesture = (e) => {
      // Do not override if the user's first click was the toggle button itself.
      if (e.target?.closest?.("[data-music-toggle]")) {
        removeGestureListeners();
        return;
      }
      removeGestureListeners();
      if (!userPausedRef.current) {
        tryPlay();
      }
    };

    const attachGestureListeners = () => {
      if (gestureListenersAttached || userPausedRef.current) return;
      gestureListenersAttached = true;
      window.addEventListener("pointerdown", handleFirstGesture, { once: true, passive: true });
      window.addEventListener("keydown", handleFirstGesture, { once: true });
      window.addEventListener("touchstart", handleFirstGesture, { once: true, passive: true });
    };

    const handleVisibilityChange = () => {
      if (!audioRef.current) return;
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = !audioRef.current.paused;
        if (!audioRef.current.paused) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
      } else if (wasPlayingBeforeHideRef.current && !userPausedRef.current) {
        tryPlay();
      }
    };

    tryPlay();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      removeGestureListeners();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      audio.pause();
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userPausedRef.current = true;
      wasPlayingBeforeHideRef.current = false;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  };

  return (
    <>
      <button
        type="button"
        data-music-toggle
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label="Background music"
        className="fixed bottom-8 right-8 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-paper/30 bg-void/80 text-paper/80 backdrop-blur-sm transition hover:scale-105 hover:border-paper/60 hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f967fb]"
      >
        <svg
          width="28"
          height="12"
          viewBox="0 0 28 12"
          aria-hidden="true"
          className={`transition-opacity duration-300 ${
            isPlaying ? "squiggle-anim opacity-100" : "opacity-40"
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
