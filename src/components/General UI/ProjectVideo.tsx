"use client";

import { useEffect, useRef } from "react";

export default function ProjectVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if(video) video.muted = false

    // Restore src if a previous cleanup removed it (Strict Mode remount)
    if (!video.getAttribute("src")) video.src = src;

    // Cleanup runs when the user navigates away (unmount)
    return () => {
      if (video) {
        video.pause();
        video.removeAttribute("src"); // stops buffering/downloading too
        video.load();
      }
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      loop
      autoPlay
      
      playsInline
      controls
      className="mx-auto"
    />
  );
}
