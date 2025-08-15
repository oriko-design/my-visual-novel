export interface Character {
  id: string;
  name: string;
  expressions: {
    [key: string]: string; // expression name -> image path
  };
}

export interface Choice {
  id: string;
  text: string;
  targetScene: string;
  condition?: string;
}

export interface DialogueLine {
  id: string;
  speaker: string | null; // null for narrator
  text: string;
  expression?: string;
  background?: string;
  effects?: string[];
  audio?: string;
  video?: string; // path to video file for special scenes
  backgroundMusic?: string; // path to background music file
}

export interface Scene {
  id: string;
  title?: string;
  background?: string;
  dialogue: DialogueLine[];
  choices?: Choice[];
  nextScene?: string; // if no choices, auto-advance to this scene
  effects?: string[];
  isEnding?: boolean;
}

export interface StoryData {
  title: string;
  characters: { [key: string]: Character };
  scenes: { [key: string]: Scene };
  startScene: string;
}

export interface GameState {
  currentScene: string;
  currentDialogueIndex: number;
  visitedScenes: string[];
  choicesMade: { [sceneId: string]: string };
  saveSlots: SaveData[];
}

export interface SaveData {
  id: number;
  timestamp: number;
  currentScene: string;
  currentDialogueIndex: number;
  visitedScenes: string[];
  choicesMade: { [sceneId: string]: string };
  metadata?: {
    playTime: number;
    sceneTitle?: string;
  };
}

export interface GameSettings {
  textSpeed: number;
  autoPlay: boolean;
  skipRead: boolean;
  volume: {
    master: number;
    bgm: number;
    se: number;
    voice: number;
  };
}