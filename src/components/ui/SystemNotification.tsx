'use client';

import { useEffect, useState } from 'react';

interface SystemNotificationProps {
  message: string;
  type?: 'info' | 'warning' | 'error' | 'countdown';
  visible?: boolean;
  duration?: number;
  onComplete?: () => void;
}

export default function SystemNotification({ 
  message, 
  type = 'info', 
  visible = true,
  duration,
  onComplete 
}: SystemNotificationProps) {
  const [show, setShow] = useState(visible);

  useEffect(() => {
    setShow(visible);
    
    if (visible && duration && onComplete) {
      const timer = setTimeout(() => {
        setShow(false);
        onComplete();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onComplete]);

  if (!show) return null;

  const getTypeStyles = () => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-900/90 border-yellow-600 text-yellow-200';
      case 'error':
        return 'bg-red-900/90 border-red-600 text-red-200';
      case 'countdown':
        return 'bg-red-900/95 border-red-500 text-red-100 animate-pulse';
      default:
        return 'bg-blue-900/90 border-blue-600 text-blue-200';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'warning':
        return '⚠️';
      case 'error':
        return '❌';
      case 'countdown':
        return '⏰';
      default:
        return 'ℹ️';
    }
  };

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-30 animate-slideDown">
      <div className={`
        px-6 py-4 rounded-lg border-2 backdrop-blur-sm shadow-lg
        ${getTypeStyles()}
        max-w-lg w-full mx-4
      `}>
        <div className="flex items-center space-x-3">
          <div className="text-2xl">
            {getIcon()}
          </div>
          <div className="flex-1">
            <div className="font-bold text-lg mb-1">
              {type === 'countdown' ? '系統警告' : '通知'}
            </div>
            <div className="text-sm leading-relaxed">
              {message}
            </div>
          </div>
        </div>
        
        {type === 'countdown' && (
          <div className="mt-3 pt-3 border-t border-current/20">
            <div className="text-xs text-current/80 text-center animate-pulse">
              システムアップデート進行中...
            </div>
          </div>
        )}
      </div>
    </div>
  );
}