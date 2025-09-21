// LocalStorage service for MyAnimeShelf
// Schema version for potential migrations
const STORAGE_VERSION = '1.0.0';
const STORAGE_KEY = 'myAnimeShelf_v1';
const SETTINGS_KEY = 'myAnimeShelf_settings';

// Default state structure
const DEFAULT_STATE = {
  version: STORAGE_VERSION,
  animes: [], // All available anime (initially loaded from dataset)
  watchlist: [], // Anime user wants to watch
  watched: [], // Anime user has watched
  lastUpdated: new Date().toISOString(),
};

const DEFAULT_SETTINGS = {
  backgroundVideoEnabled: true,
  compactMode: false,
  sortBy: 'popularity', // 'popularity', 'alphabetical', 'year'
};

/**
 * Load anime data from localStorage
 * @returns {Object} The anime data state
 */
export const loadAnimeData = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return DEFAULT_STATE;
    }
    
    const parsed = JSON.parse(stored);
    
    // Check for version compatibility and migrate if needed
    if (parsed.version !== STORAGE_VERSION) {
      console.log('Migrating anime data to new version');
      return migrateData(parsed);
    }
    
    return parsed;
  } catch (error) {
    console.error('Error loading anime data from localStorage:', error);
    return DEFAULT_STATE;
  }
};

/**
 * Save anime data to localStorage
 * @param {Object} state - The state to save
 */
export const saveAnimeData = (state) => {
  try {
    const dataToSave = {
      ...state,
      version: STORAGE_VERSION,
      lastUpdated: new Date().toISOString(),
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.error('Error saving anime data to localStorage:', error);
    // Handle quota exceeded or other errors
    if (error.name === 'QuotaExceededError') {
      alert('Storage quota exceeded. Please clear some data or export your lists.');
    }
  }
};

/**
 * Load user settings from localStorage
 * @returns {Object} User settings
 */
export const loadSettings = () => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Error loading settings:', error);
    return DEFAULT_SETTINGS;
  }
};

/**
 * Save user settings to localStorage
 * @param {Object} settings - Settings to save
 */
export const saveSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
};

/**
 * Clear all data (reset to initial state)
 */
export const clearAllData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SETTINGS_KEY);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

/**
 * Export current data as JSON
 * @param {Object} state - Current app state
 * @returns {string} JSON string of the data
 */
export const exportData = (state) => {
  const exportData = {
    ...state,
    exportedAt: new Date().toISOString(),
    appVersion: STORAGE_VERSION,
  };
  
  return JSON.stringify(exportData, null, 2);
};

/**
 * Import data from JSON
 * @param {string} jsonString - JSON string to import
 * @returns {Object} Parsed and validated data
 */
export const importData = (jsonString) => {
  try {
    const data = JSON.parse(jsonString);
    
    // Validate the structure
    if (!data.animes || !Array.isArray(data.animes)) {
      throw new Error('Invalid data structure: missing animes array');
    }
    
    // Ensure required arrays exist
    return {
      ...DEFAULT_STATE,
      ...data,
      watchlist: Array.isArray(data.watchlist) ? data.watchlist : [],
      watched: Array.isArray(data.watched) ? data.watched : [],
    };
  } catch (error) {
    console.error('Error importing data:', error);
    throw new Error('Invalid JSON data or corrupted file');
  }
};

/**
 * Migrate data from older versions
 * @param {Object} oldData - Data from previous version
 * @returns {Object} Migrated data
 */
const migrateData = (oldData) => {
  // For now, just update the version and maintain existing structure
  // Future migrations would handle schema changes here
  return {
    ...DEFAULT_STATE,
    ...oldData,
    version: STORAGE_VERSION,
  };
};

/**
 * Get storage usage information
 * @returns {Object} Storage usage stats
 */
export const getStorageInfo = () => {
  try {
    const animeData = localStorage.getItem(STORAGE_KEY);
    const settingsData = localStorage.getItem(SETTINGS_KEY);
    
    const animeSize = animeData ? new Blob([animeData]).size : 0;
    const settingsSize = settingsData ? new Blob([settingsData]).size : 0;
    
    return {
      animeDataSize: animeSize,
      settingsSize: settingsSize,
      totalSize: animeSize + settingsSize,
      isSupported: typeof Storage !== 'undefined',
    };
  } catch (error) {
    console.error('Error getting storage info:', error);
    return {
      animeDataSize: 0,
      settingsSize: 0,
      totalSize: 0,
      isSupported: false,
    };
  }
};