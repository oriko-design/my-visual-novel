'use client';

import { useState } from 'react';
import { Choice } from '@/types/story';
import { playClickSound, initializeAudio } from '@/utils/audioUtils';

interface ChoicesDisplayProps {
  choices: Choice[];
  onChoiceSelect: (choice: Choice) => void;
  visible?: boolean;
}

export default function ChoicesDisplay({ 
  choices, 
  onChoiceSelect, 
  visible = true 
}: ChoicesDisplayProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (!visible || !choices.length) {
    return null;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-20 bg-black/50 backdrop-blur-sm">
      <div className="bg-gray-900/95 rounded-lg p-8 max-w-2xl w-full mx-4 border border-gray-700">
        <div className="text-white text-lg mb-6 text-center">
          選択してください
        </div>
        
        <div className="space-y-4">
          {choices.map((choice, index) => (
            <button
              key={choice.id}
              className={`
                w-full text-left p-4 rounded-lg border transition-all duration-200
                ${hoveredIndex === index 
                  ? 'bg-blue-600/20 border-blue-400 text-blue-300 transform scale-105' 
                  : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50'
                }
              `}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={async () => {
                // 音声を再生
                playClickSound();
                // 初回クリック時に音声を初期化
                await initializeAudio();
                // 選択肢を選択
                onChoiceSelect(choice);
              }}
            >
              <div className="flex items-center">
                <div className="w-6 h-6 rounded-full border border-current mr-3 flex items-center justify-center">
                  <div className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    hoveredIndex === index ? 'bg-current scale-100' : 'scale-0'
                  }`} />
                </div>
                <div className="text-base leading-relaxed">
                  {choice.text}
                </div>
              </div>
            </button>
          ))}
        </div>
        
        <div className="text-center mt-6 text-gray-500 text-sm">
          選択肢をクリックして進んでください
        </div>
      </div>
    </div>
  );
}