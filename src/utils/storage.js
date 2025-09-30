import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
  HIGH_SCORE: "@cube_craze_high_score",
  SETTINGS: "@cube_craze_settings",
  THEME: "@cube_craze_theme",
  GAME_PROGRESS: "@cube_craze_game_progress",
};

export const saveHighScore = async (score) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.HIGH_SCORE, score.toString());
  } catch (error) {
    console.error("Error saving high score:", error);
  }
};

export const loadHighScore = async () => {
  try {
    const score = await AsyncStorage.getItem(STORAGE_KEYS.HIGH_SCORE);
    return score ? parseInt(score, 10) : 0;
  } catch (error) {
    console.error("Error loading high score:", error);
    return 0;
  }
};

export const saveSettings = async (settings) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error("Error saving settings:", error);
  }
};

export const loadSettings = async () => {
  try {
    const settings = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
    return settings ? JSON.parse(settings) : null;
  } catch (error) {
    console.error("Error loading settings:", error);
    return null;
  }
};

export const saveTheme = async (theme) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error("Error saving theme:", error);
  }
};

export const loadTheme = async () => {
  try {
    const theme = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
    return theme || "classic";
  } catch (error) {
    console.error("Error loading theme:", error);
    return "classic";
  }
};

export const saveGameProgress = async (gameState) => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.GAME_PROGRESS,
      JSON.stringify(gameState)
    );
  } catch (error) {
    console.error("Error saving game progress:", error);
  }
};

export const loadGameProgress = async () => {
  try {
    const progress = await AsyncStorage.getItem(STORAGE_KEYS.GAME_PROGRESS);
    return progress ? JSON.parse(progress) : null;
  } catch (error) {
    console.error("Error loading game progress:", error);
    return null;
  }
};

export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
  } catch (error) {
    console.error("Error clearing all data:", error);
  }
};

export const clearGameProgress = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.GAME_PROGRESS);
  } catch (error) {
    console.error("Error clearing game progress:", error);
  }
};
