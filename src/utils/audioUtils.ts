class AudioManager {
  private clickSound: HTMLAudioElement | null = null;
  private notificationSound: HTMLAudioElement | null = null;
  private backgroundMusic: HTMLAudioElement | null = null;
  private sceneBGM: HTMLAudioElement | null = null;
  private titleTransition: HTMLAudioElement | null = null;
  private initialized = false;
  private volume = 0.3;
  private musicVolume = 0.2;

  constructor() {
    if (typeof window !== 'undefined') {
      this.clickSound = new Audio('/assets/sounds/決定ボタンを押す23.mp3');
      this.clickSound.volume = this.volume;
      this.clickSound.preload = 'auto';
      
      this.notificationSound = new Audio('/assets/sounds/説明ウインドウが開く.mp3');
      this.notificationSound.volume = this.volume;
      this.notificationSound.preload = 'auto';
      
      this.backgroundMusic = new Audio('/assets/sounds/タイトル画面音楽.mp3');
      this.backgroundMusic.volume = this.musicVolume;
      this.backgroundMusic.loop = true;
      this.backgroundMusic.preload = 'auto';
      
      this.titleTransition = new Audio('/assets/sounds/ニュースタイトル表示4.mp3');
      this.titleTransition.volume = this.volume;
      this.titleTransition.preload = 'auto';
    }
  }

  async initialize(): Promise<void> {
    if (this.initialized || !this.clickSound) return;

    try {
      // ブラウザの自動再生ポリシーに対応するため、ユーザーインタラクション後に初期化
      await this.clickSound.play();
      this.clickSound.pause();
      this.clickSound.currentTime = 0;
      this.initialized = true;
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    }
  }

  playClickSound(): void {
    if (!this.clickSound) return;

    try {
      // 初期化されていない場合は初期化を試行
      if (!this.initialized) {
        this.initialize();
      }

      // 音声を最初から再生
      this.clickSound.currentTime = 0;
      this.clickSound.play().catch(error => {
        console.warn('Failed to play click sound:', error);
      });
    } catch (error) {
      console.warn('Click sound playback error:', error);
    }
  }

  playNotificationSound(): void {
    if (!this.notificationSound) return;

    try {
      // 初期化されていない場合は初期化を試行
      if (!this.initialized) {
        this.initialize();
      }

      // 音声を最初から再生
      this.notificationSound.currentTime = 0;
      this.notificationSound.play().catch(error => {
        console.warn('Failed to play notification sound:', error);
      });
    } catch (error) {
      console.warn('Notification sound playback error:', error);
    }
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.clickSound) {
      this.clickSound.volume = this.volume;
    }
    if (this.notificationSound) {
      this.notificationSound.volume = this.volume;
    }
    if (this.titleTransition) {
      this.titleTransition.volume = this.volume;
    }
  }

  getVolume(): number {
    return this.volume;
  }

  async playBackgroundMusic(): Promise<void> {
    if (!this.backgroundMusic) return;

    try {
      // 初期化されていない場合は初期化を試行
      if (!this.initialized) {
        await this.initialize();
      }

      this.backgroundMusic.currentTime = 0;
      await this.backgroundMusic.play();
    } catch (error) {
      console.warn('Failed to play background music:', error);
    }
  }

  pauseBackgroundMusic(): void {
    if (this.backgroundMusic && !this.backgroundMusic.paused) {
      this.backgroundMusic.pause();
    }
  }

  stopBackgroundMusic(): void {
    if (this.backgroundMusic) {
      this.backgroundMusic.pause();
      this.backgroundMusic.currentTime = 0;
    }
  }

  setMusicVolume(volume: number): void {
    this.musicVolume = Math.max(0, Math.min(1, volume));
    if (this.backgroundMusic) {
      this.backgroundMusic.volume = this.musicVolume;
    }
  }

  getMusicVolume(): number {
    return this.musicVolume;
  }

  playTitleTransition(): void {
    if (!this.titleTransition) return;

    try {
      // 初期化されていない場合は初期化を試行
      if (!this.initialized) {
        this.initialize();
      }

      // 音声を最初から再生
      this.titleTransition.currentTime = 0;
      this.titleTransition.play().catch(error => {
        console.warn('Failed to play title transition sound:', error);
      });
    } catch (error) {
      console.warn('Title transition sound playback error:', error);
    }
  }

  playAudioFile(audioPath: string): void {
    try {
      // 初期化されていない場合は初期化を試行
      if (!this.initialized) {
        this.initialize();
      }

      // 動的に音声ファイルを作成して再生
      const audio = new Audio(audioPath);
      audio.volume = this.volume;
      audio.currentTime = 0;
      audio.play().catch(error => {
        console.warn(`Failed to play audio file ${audioPath}:`, error);
      });
    } catch (error) {
      console.warn(`Audio file playback error for ${audioPath}:`, error);
    }
  }

  async playSceneBGM(bgmPath: string): Promise<void> {
    try {
      // 既存のシーンBGMを停止
      if (this.sceneBGM) {
        this.sceneBGM.pause();
        this.sceneBGM.currentTime = 0;
      }

      // 初期化されていない場合は初期化を試行
      if (!this.initialized) {
        await this.initialize();
      }

      // 新しいBGMを作成・再生
      this.sceneBGM = new Audio(bgmPath);
      this.sceneBGM.volume = this.musicVolume * 0.7; // シーンBGMは少し音量を下げる
      this.sceneBGM.loop = true;
      this.sceneBGM.preload = 'auto';
      
      await this.sceneBGM.play();
    } catch (error) {
      console.warn(`Failed to play scene BGM ${bgmPath}:`, error);
    }
  }

  stopSceneBGM(): void {
    if (this.sceneBGM) {
      this.sceneBGM.pause();
      this.sceneBGM.currentTime = 0;
      this.sceneBGM = null;
    }
  }
}

// シングルトンインスタンスを作成
const audioManager = new AudioManager();

export const playClickSound = () => audioManager.playClickSound();
export const playNotificationSound = () => audioManager.playNotificationSound();
export const initializeAudio = () => audioManager.initialize();
export const setAudioVolume = (volume: number) => audioManager.setVolume(volume);
export const getAudioVolume = () => audioManager.getVolume();
export const playBackgroundMusic = () => audioManager.playBackgroundMusic();
export const pauseBackgroundMusic = () => audioManager.pauseBackgroundMusic();
export const stopBackgroundMusic = () => audioManager.stopBackgroundMusic();
export const setMusicVolume = (volume: number) => audioManager.setMusicVolume(volume);
export const getMusicVolume = () => audioManager.getMusicVolume();
export const playTitleTransition = () => audioManager.playTitleTransition();
export const playAudioFile = (audioPath: string) => audioManager.playAudioFile(audioPath);
export const playSceneBGM = (bgmPath: string) => audioManager.playSceneBGM(bgmPath);
export const stopSceneBGM = () => audioManager.stopSceneBGM();

export default audioManager;