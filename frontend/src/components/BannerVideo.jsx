import React, { useEffect, useRef } from 'react';

const LOCAL_VIDEO_SRC = '/videos/banner-bg.mp4';
const FALLBACK_VIDEO_SRC = 'https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_30fps.mp4';

export default function BannerVideo({ src = LOCAL_VIDEO_SRC }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMotionPreference = () => {
      const video = videoRef.current;
      if (!video) return;

      if (mediaQuery.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    syncMotionPreference();
    mediaQuery.addEventListener('change', syncMotionPreference);
    return () => mediaQuery.removeEventListener('change', syncMotionPreference);
  }, []);

  const handleError = (event) => {
    const video = event.currentTarget;
    if (video.dataset.fallbackApplied === 'true') return;

    video.dataset.fallbackApplied = 'true';
    video.src = FALLBACK_VIDEO_SRC;
    video.load();
    video.play().catch(() => {});
  };

  return (
    <div className="banner-video-wrap" aria-hidden="true">
      <video
        ref={videoRef}
        className="banner-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        src={src}
        onError={handleError}
      />
      <div className="banner-video-overlay" />
    </div>
  );
}
