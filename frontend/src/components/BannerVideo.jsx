import React, { useEffect, useRef } from 'react';

const LOCAL_VIDEO_SRC = '/videos/banner-bg.mp4';
const FALLBACK_VIDEO_SRC = 'https://assets.mixkit.co/videos/preview/mixkit-technology-digital-data-network-4814-large.mp4';

export default function BannerVideo({ src = LOCAL_VIDEO_SRC }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Test if local video exists, fall back immediately if not
    fetch(src, { method: 'HEAD' })
      .then((res) => {
        if (!res.ok) throw new Error('not found');
      })
      .catch(() => {
        video.src = FALLBACK_VIDEO_SRC;
        video.load();
      });

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      if (mediaQuery.matches) video.pause();
      else video.play().catch(() => {});
    };
    syncMotion();
    mediaQuery.addEventListener('change', syncMotion);
    return () => mediaQuery.removeEventListener('change', syncMotion);
  }, [src]);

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
