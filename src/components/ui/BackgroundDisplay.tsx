'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface BackgroundDisplayProps {
  background?: string;
  effects?: string[];
  className?: string;
}

export default function BackgroundDisplay({ 
  background, 
  effects = [],
  className = '' 
}: BackgroundDisplayProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentBg, setCurrentBg] = useState(background);

  useEffect(() => {
    if (background !== currentBg) {
      setImageLoaded(false);
      setCurrentBg(background);
    }
  }, [background, currentBg]);

  const getEffectClasses = () => {
    let classes = '';
    
    if (effects.includes('whiteBlur')) {
      classes += ' filter blur-sm brightness-150 ';
    }
    
    if (effects.includes('sepia')) {
      classes += ' filter sepia ';
    }
    
    if (effects.includes('flashback')) {
      classes += ' filter sepia opacity-70 ';
    }
    
    if (effects.includes('fadeToBlack')) {
      classes += ' transition-all duration-2000 opacity-0 ';
    }
    
    return classes;
  };

  const getOverlayEffects = () => {
    const overlays = [];
    
    if (effects.includes('whiteFlash')) {
      overlays.push(
        <div 
          key="whiteFlash" 
          className="absolute inset-0 bg-white animate-pulse opacity-80 z-10" 
        />
      );
    }
    
    if (effects.includes('tearEffect')) {
      overlays.push(
        <div 
          key="tearEffect" 
          className="absolute inset-0 bg-blue-500/10 opacity-30 blur-sm z-10" 
        />
      );
    }
    
    return overlays;
  };

  if (!currentBg) {
    return (
      <div className={`fixed inset-0 bg-gradient-to-b from-gray-900 to-black z-0 ${className}`}>
        {getOverlayEffects()}
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 z-0 ${className}`}>
      <div className="relative w-full h-full">
        <Image
          src={currentBg}
          alt="Background"
          fill
          className={`object-cover transition-all duration-1000 ${getEffectClasses()}`}
          onLoad={() => setImageLoaded(true)}
          priority
        />
        
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-900 animate-pulse" />
        )}
        
        {getOverlayEffects()}
        
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
    </div>
  );
}