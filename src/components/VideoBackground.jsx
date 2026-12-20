import { useState } from 'react';
import { CyberBackground } from './CyberBackground';

export function VideoBackground({ src = '/videos/background.mp4' }) {
  const [videoFailed, setVideoFailed] = useState(false);

  if (videoFailed) {
    return <CyberBackground />;
  }

  return (
    <div className="video-bg" aria-hidden="true">
      <video
        className="video-bg-media"
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onError={() => setVideoFailed(true)}
      />
      <div className="video-bg-overlay" />
      <div className="cyber-bg-scanline" />
    </div>
  );
}
