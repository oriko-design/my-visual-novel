'use client';

import { useState, useEffect, useCallback } from 'react';
import { playNotificationSound, playClickSound, initializeAudio, playAudioFile, playSceneBGM, stopSceneBGM } from '@/utils/audioUtils';
import { GameState, Scene, Choice, DialogueLine } from '@/types/story';
import { storyData } from '@/data/story';
import DialogueBox from '@/components/ui/DialogueBox';
import ProtagonistDialogue from '@/components/ui/ProtagonistDialogue';
import CharacterDisplay from '@/components/ui/CharacterDisplay';
import BackgroundDisplay from '@/components/ui/BackgroundDisplay';
import ChoicesDisplay from '@/components/ui/ChoicesDisplay';
import SystemNotification from '@/components/ui/SystemNotification';
import TitleScreen from '@/components/ui/TitleScreen';
import GameMenu from '@/components/ui/GameMenu';
import FinDisplay from '@/components/ui/FinDisplay';
import VideoDisplay from '@/components/ui/VideoDisplay';

interface GameEngineProps {
  className?: string;
}

type GameMode = 'title' | 'playing' | 'menu' | 'settings' | 'save' | 'load';

export default function GameEngine({ className = '' }: GameEngineProps) {
  const [gameMode, setGameMode] = useState<GameMode>('title');
  const [gameState, setGameState] = useState<GameState>({
    currentScene: storyData.startScene,
    currentDialogueIndex: 0,
    visitedScenes: [storyData.startScene],
    choicesMade: {},
    saveSlots: []
  });

  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [currentDialogue, setCurrentDialogue] = useState<DialogueLine | null>(null);
  const [showChoices, setShowChoices] = useState(false);
  const [showSystemNotification, setShowSystemNotification] = useState(false);
  const [systemMessage, setSystemMessage] = useState('');
  const [systemType, setSystemType] = useState<'info' | 'warning' | 'error' | 'countdown'>('info');
  const [showFin, setShowFin] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [videoSrc, setVideoSrc] = useState('');


  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameMode === 'playing') {
        switch (e.key) {
          case 'Escape':
            setGameMode('menu');
            break;
          case ' ':
          case 'Enter':
            if (!showChoices && !showSystemNotification) {
              e.preventDefault();
              advanceDialogue();
            }
            break;
        }
      } else if (gameMode === 'menu' && e.key === 'Escape') {
        setGameMode('playing');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameMode, showChoices, showSystemNotification]);

  // Load current scene
  useEffect(() => {
    if (gameMode === 'playing') {
      const scene = storyData.scenes[gameState.currentScene];
      if (scene) {
        setCurrentScene(scene);
        setCurrentDialogue(scene.dialogue[gameState.currentDialogueIndex] || null);
      }
    }
  }, [gameState.currentScene, gameState.currentDialogueIndex, gameMode]);

  // Handle system notifications and special effects
  useEffect(() => {
    // Handle notification sound effect
    if (currentDialogue?.effects?.includes('notification')) {
      playNotificationSound();
    }

    if (currentDialogue?.speaker === 'system') {
      setSystemMessage(currentDialogue.text);
      setSystemType(currentDialogue.effects?.includes('countdown') ? 'countdown' : 'info');
      setShowSystemNotification(true);
    } else {
      setShowSystemNotification(false);
    }

    // Handle fin display
    if (currentDialogue?.effects?.includes('showFin')) {
      setShowFin(true);
    }

    // Handle video display
    if (currentDialogue?.video) {
      setVideoSrc(currentDialogue.video);
      setShowVideo(true);
    } else {
      setShowVideo(false);
    }

    // Handle dialogue-specific audio
    if (currentDialogue?.audio) {
      playAudioFile(currentDialogue.audio);
    }

    // Handle background music
    if (currentDialogue?.backgroundMusic) {
      playSceneBGM(currentDialogue.backgroundMusic);
    }
  }, [currentDialogue]);

  const advanceDialogue = useCallback(() => {
    if (!currentScene) return;

    const nextIndex = gameState.currentDialogueIndex + 1;
    
    if (nextIndex < currentScene.dialogue.length) {
      // More dialogue in current scene
      setGameState(prev => ({
        ...prev,
        currentDialogueIndex: nextIndex
      }));
    } else {
      // End of dialogue
      if (currentScene.choices && currentScene.choices.length > 0) {
        // Show choices
        setShowChoices(true);
      } else if (currentScene.nextScene) {
        // Auto-advance to next scene
        moveToScene(currentScene.nextScene);
      } else {
        // End of game or scene
        console.log('Scene completed');
      }
    }
  }, [currentScene, gameState.currentDialogueIndex]);

  const moveToScene = useCallback((sceneId: string) => {
    const newScene = storyData.scenes[sceneId];
    if (!newScene) return;

    setGameState(prev => ({
      ...prev,
      currentScene: sceneId,
      currentDialogueIndex: 0,
      visitedScenes: [...prev.visitedScenes, sceneId]
    }));

    setShowChoices(false);
  }, []);

  const handleChoiceSelect = useCallback((choice: Choice) => {
    setGameState(prev => ({
      ...prev,
      choicesMade: {
        ...prev.choicesMade,
        [gameState.currentScene]: choice.id
      }
    }));

    moveToScene(choice.targetScene);
  }, [gameState.currentScene, moveToScene]);

  const handleDialogueComplete = useCallback(() => {
    if (currentDialogue?.speaker === 'system') {
      // Auto-advance system messages after a short delay
      setTimeout(() => {
        advanceDialogue();
      }, 2000);
    } else {
      // Wait for user input
    }
  }, [currentDialogue, advanceDialogue]);

  const handleClick = useCallback(async () => {
    if (gameMode !== 'playing') return;
    if (showChoices) return; // Don't advance when choices are showing
    if (showSystemNotification && currentDialogue?.speaker === 'system') return; // Wait for system message
    if (showFin) return; // Don't advance when fin is showing
    if (showVideo) return; // Don't advance when video is playing
    
    // Play click sound immediately for instant feedback
    playClickSound();
    
    // Initialize audio in background (non-blocking)
    initializeAudio();
    
    advanceDialogue();
  }, [gameMode, showChoices, showSystemNotification, showFin, showVideo, currentDialogue, advanceDialogue]);

  const handleVideoEnd = useCallback(() => {
    setShowVideo(false);
    // Auto-advance dialogue after video ends
    advanceDialogue();
  }, [advanceDialogue]);

  // Game mode handlers
  const startNewGame = useCallback(() => {
    setGameState({
      currentScene: storyData.startScene,
      currentDialogueIndex: 0,
      visitedScenes: [storyData.startScene],
      choicesMade: {},
      saveSlots: []
    });
    setGameMode('playing');
  }, []);

  const loadGame = useCallback(() => {
    // For now, just start a new game
    // TODO: Implement proper load functionality
    setGameMode('load');
  }, []);

  const openSettings = useCallback(() => {
    setGameMode('settings');
  }, []);

  const returnToTitle = useCallback(() => {
    setGameMode('title');
  }, []);

  const saveGame = useCallback(() => {
    // TODO: Implement save functionality
    console.log('Save game');
    setGameMode('playing');
  }, []);

  const closeMenu = useCallback(() => {
    setGameMode('playing');
  }, []);

  const returnToTitleAfterFin = useCallback(() => {
    setShowFin(false);
    setGameState({
      currentScene: storyData.startScene,
      currentDialogueIndex: 0,
      visitedScenes: [storyData.startScene],
      choicesMade: {},
      saveSlots: []
    });
    setGameMode('title');
  }, []);

  // Get current character and expression
  const getCurrentCharacter = () => {
    if (!currentDialogue?.speaker || currentDialogue.speaker === 'system') return null;
    return storyData.characters[currentDialogue.speaker];
  };

  const getCurrentExpression = () => {
    return currentDialogue?.expression || 'normal';
  };

  const getCurrentBackground = () => {
    return currentDialogue?.background || currentScene?.background;
  };

  const getCurrentEffects = () => {
    return [...(currentDialogue?.effects || []), ...(currentScene?.effects || [])];
  };

  // Render based on game mode
  if (gameMode === 'title') {
    return (
      <div className={`fixed inset-0 ${className}`}>
        <TitleScreen
          onStartGame={startNewGame}
          onLoadGame={loadGame}
          onSettings={openSettings}
        />
      </div>
    );
  }

  if (gameMode === 'settings' || gameMode === 'save' || gameMode === 'load') {
    return (
      <div className={`fixed inset-0 bg-black flex items-center justify-center ${className}`}>
        <div className="text-white text-xl">
          {gameMode === 'settings' && 'Settings - Coming Soon'}
          {gameMode === 'save' && 'Save Game - Coming Soon'}
          {gameMode === 'load' && 'Load Game - Coming Soon'}
        </div>
        <button
          onClick={() => setGameMode('playing')}
          className="absolute bottom-8 right-8 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded text-white"
        >
          戻る
        </button>
      </div>
    );
  }

  if (!currentScene || !currentDialogue) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div 
      className={`fixed inset-0 ${gameMode === 'playing' ? 'cursor-pointer' : ''} ${className}`}
      onClick={handleClick}
    >
      {/* Background */}
      <BackgroundDisplay 
        background={getCurrentBackground()}
        effects={getCurrentEffects()}
      />

      {/* Character */}
      <CharacterDisplay 
        character={getCurrentCharacter()}
        expression={getCurrentExpression()}
        effects={getCurrentEffects()}
        visible={!!getCurrentCharacter()}
      />

      {/* System Notification */}
      {showSystemNotification && gameMode === 'playing' && (
        <SystemNotification
          message={systemMessage}
          type={systemType}
          visible={showSystemNotification}
          duration={currentDialogue.speaker === 'system' ? 3000 : undefined}
          onComplete={() => setShowSystemNotification(false)}
        />
      )}

      {/* Dialogue Box */}
      {currentDialogue.speaker !== 'system' && currentDialogue.speaker !== 'protagonist' && gameMode === 'playing' && (
        <DialogueBox 
          dialogue={currentDialogue}
          characters={storyData.characters}
          onComplete={handleDialogueComplete}
          textSpeed={30}
        />
      )}

      {/* Protagonist Dialogue */}
      {currentDialogue.speaker === 'protagonist' && gameMode === 'playing' && (
        <ProtagonistDialogue 
          dialogue={currentDialogue}
          onComplete={handleDialogueComplete}
          textSpeed={30}
        />
      )}

      {/* Choices */}
      {showChoices && currentScene.choices && gameMode === 'playing' && (
        <ChoicesDisplay 
          choices={currentScene.choices}
          onChoiceSelect={handleChoiceSelect}
          visible={showChoices}
        />
      )}

      {/* Game Menu */}
      <GameMenu
        visible={gameMode === 'menu'}
        onClose={closeMenu}
        onSave={saveGame}
        onLoad={loadGame}
        onSettings={openSettings}
        onTitleScreen={returnToTitle}
      />

      {/* Debug Info (remove in production) */}
      {gameMode === 'playing' && (
        <div className="fixed top-4 right-4 text-white text-xs bg-black/50 p-2 rounded pointer-events-none">
          Scene: {gameState.currentScene}<br/>
          Dialogue: {gameState.currentDialogueIndex}<br/>
          Speaker: {currentDialogue.speaker || 'narrator'}
        </div>
      )}

      {/* Fin Display */}
      <FinDisplay 
        visible={showFin} 
        onComplete={returnToTitleAfterFin}
        autoReturnDelay={5000}
      />

      {/* Video Display */}
      <VideoDisplay 
        visible={showVideo}
        videoSrc={videoSrc}
        onVideoEnd={handleVideoEnd}
      />

      {/* Controls hint */}
      {gameMode === 'playing' && !showChoices && !showFin && !showVideo && (
        <div className="fixed bottom-4 left-4 text-white text-xs bg-black/50 p-2 rounded pointer-events-none">
          Space/Enter: 進む | Esc: メニュー
        </div>
      )}
    </div>
  );
}