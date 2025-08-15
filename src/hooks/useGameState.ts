'use client';

import { useState, useEffect, useCallback } from 'react';
import { GameState, SaveData } from '@/types/story';
import { storyData } from '@/data/story';

const STORAGE_KEY = 'novelgame_saves';
const AUTO_SAVE_KEY = 'novelgame_autosave';
const MAX_SAVE_SLOTS = 10;

const initialGameState: GameState = {
  currentScene: storyData.startScene,
  currentDialogueIndex: 0,
  visitedScenes: [storyData.startScene],
  choicesMade: {},
  saveSlots: []
};

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [playTime, setPlayTime] = useState(0);

  // Load saves from localStorage on init
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        try {
          const saves: SaveData[] = JSON.parse(savedData);
          setGameState(prev => ({ ...prev, saveSlots: saves }));
        } catch (error) {
          console.error('Failed to load saves:', error);
        }
      }

      // Load autosave
      const autoSave = localStorage.getItem(AUTO_SAVE_KEY);
      if (autoSave) {
        try {
          const saveData: SaveData = JSON.parse(autoSave);
          loadGame(saveData);
        } catch (error) {
          console.error('Failed to load autosave:', error);
        }
      }
    }
  }, []);

  // Track play time
  useEffect(() => {
    const interval = setInterval(() => {
      setPlayTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Auto-save every 30 seconds or on scene change
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      autoSave();
    }, 30000);

    return () => clearTimeout(autoSaveTimer);
  }, [gameState.currentScene]);

  const updateGameState = useCallback((updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
  }, []);

  const moveToScene = useCallback((sceneId: string) => {
    const scene = storyData.scenes[sceneId];
    if (!scene) return false;

    setGameState(prev => ({
      ...prev,
      currentScene: sceneId,
      currentDialogueIndex: 0,
      visitedScenes: [...prev.visitedScenes, sceneId]
    }));

    return true;
  }, []);

  const advanceDialogue = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      currentDialogueIndex: prev.currentDialogueIndex + 1
    }));
  }, []);

  const makeChoice = useCallback((sceneId: string, choiceId: string) => {
    setGameState(prev => ({
      ...prev,
      choicesMade: {
        ...prev.choicesMade,
        [sceneId]: choiceId
      }
    }));
  }, []);

  const createSaveData = useCallback((): SaveData => {
    const currentScene = storyData.scenes[gameState.currentScene];
    
    return {
      id: Date.now(),
      timestamp: Date.now(),
      currentScene: gameState.currentScene,
      currentDialogueIndex: gameState.currentDialogueIndex,
      visitedScenes: [...gameState.visitedScenes],
      choicesMade: { ...gameState.choicesMade },
      metadata: {
        playTime,
        sceneTitle: currentScene?.title
      }
    };
  }, [gameState, playTime]);

  const saveGame = useCallback((slotId: number) => {
    if (typeof window === 'undefined') return false;

    try {
      const saveData = createSaveData();
      saveData.id = slotId;

      const saves = [...gameState.saveSlots];
      const existingIndex = saves.findIndex(save => save.id === slotId);
      
      if (existingIndex >= 0) {
        saves[existingIndex] = saveData;
      } else {
        saves.push(saveData);
      }

      // Keep only the most recent saves
      saves.sort((a, b) => b.timestamp - a.timestamp);
      const trimmedSaves = saves.slice(0, MAX_SAVE_SLOTS);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedSaves));
      setGameState(prev => ({ ...prev, saveSlots: trimmedSaves }));

      return true;
    } catch (error) {
      console.error('Failed to save game:', error);
      return false;
    }
  }, [gameState, createSaveData]);

  const autoSave = useCallback(() => {
    if (typeof window === 'undefined') return;

    try {
      const saveData = createSaveData();
      localStorage.setItem(AUTO_SAVE_KEY, JSON.stringify(saveData));
    } catch (error) {
      console.error('Failed to autosave:', error);
    }
  }, [createSaveData]);

  const loadGame = useCallback((saveData: SaveData) => {
    try {
      setGameState(prev => ({
        ...prev,
        currentScene: saveData.currentScene,
        currentDialogueIndex: saveData.currentDialogueIndex,
        visitedScenes: [...saveData.visitedScenes],
        choicesMade: { ...saveData.choicesMade }
      }));

      if (saveData.metadata?.playTime) {
        setPlayTime(saveData.metadata.playTime);
      }

      return true;
    } catch (error) {
      console.error('Failed to load game:', error);
      return false;
    }
  }, []);

  const deleteSave = useCallback((slotId: number) => {
    if (typeof window === 'undefined') return false;

    try {
      const saves = gameState.saveSlots.filter(save => save.id !== slotId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
      setGameState(prev => ({ ...prev, saveSlots: saves }));
      return true;
    } catch (error) {
      console.error('Failed to delete save:', error);
      return false;
    }
  }, [gameState.saveSlots]);

  const resetGame = useCallback(() => {
    setGameState(initialGameState);
    setPlayTime(0);
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTO_SAVE_KEY);
    }
  }, []);

  return {
    gameState,
    playTime,
    updateGameState,
    moveToScene,
    advanceDialogue,
    makeChoice,
    saveGame,
    loadGame,
    deleteSave,
    resetGame,
    autoSave
  };
}