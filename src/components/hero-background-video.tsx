"use client";

import { useEffect, useRef } from "react";

export default function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlayback = () => {
      if (document.visibilityState !== "visible") return;

      const playback = video.play();

      if (playback !== undefined) {
        playback.catch(() => {
          // O navegador pode bloquear autoplay em determinadas condições.
          // As próximas tentativas ocorrerão quando o vídeo estiver pronto
          // ou quando a aba voltar a ficar visível.
        });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        attemptPlayback();
      }
    };

    video.addEventListener("loadeddata", attemptPlayback);
    video.addEventListener("canplay", attemptPlayback);
    video.addEventListener("canplaythrough", attemptPlayback);
    document.addEventListener("visibilitychange", handleVisibility);

    if (video.readyState >= 2) {
      attemptPlayback();
    } else {
      video.load();
    }

    return () => {
      video.removeEventListener("loadeddata", attemptPlayback);
      video.removeEventListener("canplay", attemptPlayback);
      video.removeEventListener("canplaythrough", attemptPlayback);
      document.removeEventListener("visibilitychange", handleVisibility);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="hero-background-video"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/media/josue-franco-autoridade.webp"
      disablePictureInPicture
      controlsList="nodownload noplaybackrate nofullscreen"
      tabIndex={-1}
      aria-hidden="true"
    >
      <source src="/media/hero-legal.mp4" type="video/mp4" />
    </video>
  );
}