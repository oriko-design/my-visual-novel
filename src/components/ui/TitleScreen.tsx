'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { playClickSound, initializeAudio, playBackgroundMusic, stopBackgroundMusic, playTitleTransition } from '@/utils/audioUtils';

interface TitleScreenProps {
  onStartGame: () => void;
  onLoadGame: () => void;
  onSettings: () => void;
}

export default function TitleScreen({
  onStartGame,
  onLoadGame,
  onSettings
}: TitleScreenProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Start background music when component mounts
  useEffect(() => {
    playBackgroundMusic();

    // Cleanup: stop music when component unmounts
    return () => {
      stopBackgroundMusic();
    };
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/images/新メニュー背景.png"
          alt="Menu background"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 text-center">
        {/* Game Title */}
        <div className="mb-12">
          <div className="flex justify-center">
            <Image
              src="/assets/images/新タイトル.png"
              alt="最後のアップデート"
              width={400}
              height={150}
              className="animate-textGlow"
              priority
            />
          </div>
        </div>

        {/* Menu Options */}
        <div className="flex justify-center">
          <button
            className={`
              px-8 py-4 text-xl font-medium rounded-lg border-2 transition-all duration-300
              ${hoveredIndex === 0 
                ? 'bg-blue-600/40 border-blue-400 text-blue-200 scale-105 shadow-lg shadow-blue-500/30' 
                : 'bg-black/40 border-gray-600 text-gray-300 hover:bg-gray-800/60'
              }
            `}
            onMouseEnter={() => setHoveredIndex(0)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={async () => {
              playClickSound();
              playTitleTransition();
              await initializeAudio();
              stopBackgroundMusic();
              onStartGame();
            }}
          >
            <div className="flex items-center justify-center space-x-3">
              <span>▶</span>
              <span className="japanese-text">はじめから</span>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-16 text-sm text-white opacity-70 japanese-text">
          <p>クリックして進んでください</p>
        </div>
      </div>
    </div>
  );
}