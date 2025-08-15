'use client';

import { useRef, useEffect } from 'react';

interface VideoDisplayProps {
  videoSrc: string;
  visible?: boolean;
  onVideoEnd?: () => void;
  className?: string;
}

export default function VideoDisplay({ 
  videoSrc, 
  visible = true, 
  onVideoEnd,
  className = '' 
}: VideoDisplayProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      if (onVideoEnd) {
        onVideoEnd();
      }
    };

    video.addEventListener('ended', handleEnded);
    
    // Auto-play when component becomes visible
    if (visible) {
      video.currentTime = 0;
      video.play().catch(error => {
        console.warn('Failed to play video:', error);
      });
    }

    return () => {
      video.removeEventListener('ended', handleEnded);
    };
  }, [visible, onVideoEnd]);

  if (!visible) {
    return null;
  }

  return (
    <div 
      className={`
        fixed inset-0 z-50 bg-black flex items-center justify-center
        transition-opacity duration-300
        ${visible ? 'opacity-100' : 'opacity-0'}
        ${className}
      `}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        className="max-w-full max-h-full object-contain"
        autoPlay
        muted={false}
        playsInline
        preload="auto"
      />
    </div>
  );
}