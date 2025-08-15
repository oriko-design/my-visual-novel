'use client';

import { useState, useEffect } from 'react';
import { DialogueLine } from '@/types/story';
import { playClickSound, initializeAudio } from '@/utils/audioUtils';

interface ProtagonistDialogueProps {
  dialogue: DialogueLine;
  onComplete?: () => void;
  textSpeed?: number;
  autoPlay?: boolean;
}

export default function ProtagonistDialogue({ 
  dialogue,
  onComplete, 
  textSpeed = 50,
  autoPlay = false 
}: ProtagonistDialogueProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [hoveredState, setHoveredState] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    
    if (!dialogue.text) {
      setIsComplete(true);
      return;
    }

    let currentIndex = 0;
    const intervalId = setInterval(() => {
      if (currentIndex < dialogue.text.length) {
        setDisplayedText(dialogue.text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(intervalId);
        
        if (autoPlay && onComplete) {
          setTimeout(onComplete, 2000);
        }
      }
    }, textSpeed);

    return () => clearInterval(intervalId);
  }, [dialogue.text, textSpeed, autoPlay, onComplete]);

  const handleClick = async () => {
    // 音声を再生
    playClickSound();
    
    // 初回クリック時に音声を初期化
    await initializeAudio();

    if (!isComplete) {
      setDisplayedText(dialogue.text);
      setIsComplete(true);
    } else if (onComplete) {
      onComplete();
    }
  };

  if (!dialogue.text) {
    return null;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-20 bg-black/50 backdrop-blur-sm">
      <div className="bg-gray-900/95 rounded-lg p-8 max-w-2xl w-full mx-4 border border-gray-700">
        <div className="space-y-4">
          <button
            className={`
              w-full text-left p-6 rounded-lg border transition-all duration-200 cursor-pointer
              ${hoveredState 
                ? 'bg-blue-600/20 border-blue-400 text-blue-300 transform scale-105' 
                : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50'
              }
            `}
            onMouseEnter={() => setHoveredState(true)}
            onMouseLeave={() => setHoveredState(false)}
            onClick={handleClick}
          >
            <div className="flex items-center">
              <div className="w-6 h-6 rounded-full border border-current mr-4 flex items-center justify-center">
                <div className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  hoveredState ? 'bg-current scale-100' : 'scale-0'
                }`} />
              </div>
              <div className="text-base leading-relaxed flex-1">
                {displayedText}
                {!isComplete && (
                  <span className="inline-block w-2 h-6 bg-white ml-1 animate-pulse" />
                )}
              </div>
            </div>
          </button>
        </div>
        
        <div className="text-center mt-6 text-gray-500 text-sm">
          {isComplete ? 'クリックで次へ' : 'クリックでスキップ'}
        </div>
      </div>
    </div>
  );
}