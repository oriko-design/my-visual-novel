'use client';

import { useState } from 'react';

interface GameMenuProps {
  visible: boolean;
  onClose: () => void;
  onSave: () => void;
  onLoad: () => void;
  onSettings: () => void;
  onTitleScreen: () => void;
}

export default function GameMenu({
  visible,
  onClose,
  onSave,
  onLoad,
  onSettings,
  onTitleScreen
}: GameMenuProps) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900/95 rounded-lg border border-gray-700 p-8 min-w-[300px]">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          メニュー
        </h2>
        
        <div className="space-y-3">
          <button
            onClick={onClose}
            className="w-full p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
          >
            ゲームに戻る
          </button>
          
          <button
            onClick={onSave}
            className="w-full p-3 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors"
          >
            セーブ
          </button>
          
          <button
            onClick={onLoad}
            className="w-full p-3 bg-yellow-600 hover:bg-yellow-500 text-white rounded-lg transition-colors"
          >
            ロード
          </button>
          
          <button
            onClick={onSettings}
            className="w-full p-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors"
          >
            設定
          </button>
          
          <div className="border-t border-gray-600 pt-3 mt-6">
            <button
              onClick={onTitleScreen}
              className="w-full p-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors"
            >
              タイトルに戻る
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}