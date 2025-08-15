'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Character } from '@/types/story';

interface CharacterDisplayProps {
  character?: Character | null;
  expression?: string;
  visible?: boolean;
  effects?: string[];
  className?: string;
}

export default function CharacterDisplay({ 
  character, 
  expression = 'normal', 
  visible = true,
  effects = [],
  className = '' 
}: CharacterDisplayProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
  }, [character, expression]);

  if (!character || !character.expressions[expression]) {
    return null;
  }

  const imagePath = character.expressions[expression];
  
  const getEffectClasses = () => {
    let classes = '';
    
    if (effects.includes('fadeCharacter')) {
      classes += ' opacity-50 transition-opacity duration-1000 ';
    }
    
    if (effects.includes('screenFlicker')) {
      classes += ' animate-pulse ';
    }
    
    if (effects.includes('glitch')) {
      classes += ' filter contrast-125 saturate-150 ';
    }
    
    return classes;
  };

  return (
    <div 
      className={`
        fixed left-1/2 top-[55%] transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-500
        ${visible ? 'opacity-100' : 'opacity-0'}
        ${getEffectClasses()}
        ${className}
      `}
    >
      <div className="relative flex items-center justify-center">
        <Image
          src={imagePath}
          alt={`${character.name} - ${expression}`}
          width={780}
          height={1170}
          sizes="(max-width: 768px) 60vw, (max-width: 1024px) 55vw, 50vw"
          className="object-contain h-[80vh] w-auto max-w-[95vw] sm:max-w-[90vw] md:max-w-[85vw]"
          onLoad={() => setImageLoaded(true)}
          priority
        />
        
        {effects.includes('glitch') && (
          <div className="absolute inset-0 bg-red-500/10 animate-pulse" />
        )}
      </div>
    </div>
  );
}