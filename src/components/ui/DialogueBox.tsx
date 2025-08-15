'use client';

import { useState, useEffect } from 'react';
import { DialogueLine, Character } from '@/types/story';
import { playClickSound, initializeAudio } from '@/utils/audioUtils';

interface DialogueBoxProps {
  dialogue: DialogueLine;
  characters: Record<string, Character>;
  onComplete?: () => void;
  textSpeed?: number;
  autoPlay?: boolean;
}

export default function DialogueBox({ 
  dialogue,
  characters,
  onComplete, 
  textSpeed = 50,
  autoPlay = false 
}: DialogueBoxProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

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

  if (!dialogue.speaker && !dialogue.text) {
    return null;
  }

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm text-white p-6 cursor-pointer z-20"
      onClick={handleClick}
    >
      <div className="max-w-4xl mx-auto">
        {dialogue.speaker && dialogue.speaker !== 'protagonist' && (
          <div className="text-blue-300 text-lg font-bold mb-2">
            {characters[dialogue.speaker]?.name || dialogue.speaker}
          </div>
        )}
        <div className="text-lg leading-relaxed">
          {displayedText}
          {!isComplete && (
            <span className="inline-block w-2 h-6 bg-white ml-1 animate-pulse" />
          )}
        </div>
        {isComplete && (
          <div className="flex justify-end mt-2">
            <div className="text-gray-400 text-sm animate-pulse">
              ▼ クリックで次へ
            </div>
          </div>
        )}
      </div>
    </div>
  );
}