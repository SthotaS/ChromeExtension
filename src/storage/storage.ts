/**
 * Base Storage Utility
 * Wraps chrome.storage.local for easy access to settings and state
 */

import { DEFAULT_BLOCKED_DOMAINS } from '@/utils/domains';

export interface ExtensionSettings {
  userName: string;
  focusModeEnabled: boolean;
  blockedDomains: string[];
  wallpaperMeta: {
    storageType: 'indexeddb' | 'none';
    updatedAt: string; // ISO date string
  };
}

export interface DailyFocus {
  focusText: string;
  focusDate: string; // YYYY-MM-DD
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string; // ISO date string
}

// Default settings
export const DEFAULT_SETTINGS: ExtensionSettings = {
  userName: '',
  focusModeEnabled: false,
  blockedDomains: [...DEFAULT_BLOCKED_DOMAINS],
  wallpaperMeta: {
    storageType: 'none',
    updatedAt: new Date().toISOString(),
  },
};

/**
 * Get all settings
 */
export async function getSettings(): Promise<ExtensionSettings> {
  return new Promise((resolve) => {
    chrome.storage.local.get('settings', (data) => {
      const settings = data.settings || DEFAULT_SETTINGS;
      resolve({
        ...DEFAULT_SETTINGS,
        ...settings,
        wallpaperMeta: {
          ...DEFAULT_SETTINGS.wallpaperMeta,
          ...settings.wallpaperMeta,
        },
      });
    });
  });
}

/**
 * Update specific settings field
 */
export async function updateSettings(
  updates: Partial<ExtensionSettings>
): Promise<void> {
  return new Promise((resolve) => {
    getSettings().then((settings) => {
      const updated = { ...settings, ...updates };
      chrome.storage.local.set({ settings: updated }, () => {
        resolve();
      });
    });
  });
}

/**
 * Save a single setting value
 */
export async function setSetting<K extends keyof ExtensionSettings>(
  key: K,
  value: ExtensionSettings[K]
): Promise<void> {
  return updateSettings({ [key]: value } as Partial<ExtensionSettings>);
}

/**
 * Get a single setting value
 */
export async function getSetting<K extends keyof ExtensionSettings>(
  key: K
): Promise<ExtensionSettings[K]> {
  const settings = await getSettings();
  return settings[key];
}

/**
 * Get daily focus for today
 */
export async function getDailyFocus(): Promise<DailyFocus | null> {
  return new Promise((resolve) => {
    chrome.storage.local.get('dailyFocus', (data) => {
      resolve(data.dailyFocus || null);
    });
  });
}

/**
 * Set or update daily focus
 */
export async function setDailyFocus(focus: DailyFocus): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set({ dailyFocus: focus }, () => {
      resolve();
    });
  });
}

/**
 * Clear daily focus
 */
export async function clearDailyFocus(): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.remove('dailyFocus', () => {
      resolve();
    });
  });
}

/**
 * Replace the current wallpaper metadata state.
 */
export async function setWallpaperMeta(
  wallpaperMeta: ExtensionSettings['wallpaperMeta']
): Promise<void> {
  return updateSettings({ wallpaperMeta });
}

/**
 * Get all tasks
 */
export async function getTasks(): Promise<Task[]> {
  return new Promise((resolve) => {
    chrome.storage.local.get('tasks', (data) => {
      resolve(data.tasks || []);
    });
  });
}

/**
 * Add a new task
 */
export async function addTask(task: Task): Promise<void> {
  return new Promise((resolve) => {
    getTasks().then((tasks) => {
      const updated = [...tasks, task];
      chrome.storage.local.set({ tasks: updated }, () => {
        resolve();
      });
    });
  });
}

/**
 * Update a task
 */
export async function updateTask(taskId: string, updates: Partial<Task>): Promise<void> {
  return new Promise((resolve) => {
    getTasks().then((tasks) => {
      const updated = tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t));
      chrome.storage.local.set({ tasks: updated }, () => {
        resolve();
      });
    });
  });
}

/**
 * Delete a task
 */
export async function deleteTask(taskId: string): Promise<void> {
  return new Promise((resolve) => {
    getTasks().then((tasks) => {
      const updated = tasks.filter((t) => t.id !== taskId);
      chrome.storage.local.set({ tasks: updated }, () => {
        resolve();
      });
    });
  });
}

/**
 * Replace the full task collection.
 */
export async function setTasks(tasks: Task[]): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set({ tasks }, () => {
      resolve();
    });
  });
}

/**
 * Remove all saved tasks.
 */
export async function clearTasks(): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.remove('tasks', () => {
      resolve();
    });
  });
}

/**
 * Initialize default settings if not present
 */
export async function initializeStorage(): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.get('settings', (data) => {
      if (!data.settings) {
        chrome.storage.local.set({ settings: DEFAULT_SETTINGS }, () => {
          resolve();
        });
      } else {
        resolve();
      }
    });
  });
}
