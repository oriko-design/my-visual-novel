'use client';

import { useEffect, useState } from 'react';
import { playAudioFile } from '@/utils/audioUtils';

interface FinDisplayProps {
  visible: boolean;
  onComplete?: () => void;
  autoReturnDelay?: number;
  className?: string;
}

export default function FinDisplay({ 
  visible = false, 
  onComplete, 
  autoReturnDelay = 5000,
  className = '' 
}: FinDisplayProps) {
  const [show, setShow] = useState(false);
  const [fadeInComplete, setFadeInComplete] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
      
      // Fin表示時に終了音響効果を再生
      playAudioFile('/assets/sounds/プレゼンタイトル表示2.mp3');
      
      // フェードインアニメーション完了後にタイマー開始
      const fadeInTimer = setTimeout(() => {
        setFadeInComplete(true);
      }, 2000); // フェードインアニメーションの時間と合わせる

      return () => clearTimeout(fadeInTimer);
    }
  }, [visible]);

  useEffect(() => {
    if (fadeInComplete && onComplete && autoReturnDelay > 0) {
      const autoReturnTimer = setTimeout(() => {
        onComplete();
      }, autoReturnDelay);

      return () => clearTimeout(autoReturnTimer);
    }
  }, [fadeInComplete, onComplete, autoReturnDelay]);

  const handleClick = () => {
    if (fadeInComplete && onComplete) {
      onComplete();
    }
  };

  if (!show) return null;

  return (
    <div 
      className={`
        fixed inset-0 z-50 flex items-center justify-center
        ${fadeInComplete ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={handleClick}
    >
      <div 
        className={`
          text-white text-8xl font-bold tracking-wider
          opacity-0 animate-fadeIn
          drop-shadow-2xl
          japanese-text
        `}
        style={{
          fontSize: '5rem',
          animation: 'fadeIn 2s ease-in-out forwards',
          textShadow: '0 0 20px rgba(255, 255, 255, 0.7), 0 0 40px rgba(255, 255, 255, 0.5)'
        }}
      >
        fin
      </div>
      
      {fadeInComplete && (
        <div className="absolute bottom-8 text-white text-sm opacity-70 animate-pulse">
          クリックまたは5秒後にタイトルに戻ります
        </div>
      )}
    </div>
  );
}