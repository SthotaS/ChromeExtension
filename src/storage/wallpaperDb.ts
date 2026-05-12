/**
 * IndexedDB Utility for Wallpaper Storage
 * Provides robust blob storage for user-uploaded wallpapers
 */

const DB_NAME = 'PersonalFocusExtension';
const DB_VERSION = 1;
const STORE_NAME = 'wallpapers';

let db: IDBDatabase | null = null;

/**
 * Initialize IndexedDB connection
 */
export async function initIndexedDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      reject(new Error('Failed to open IndexedDB'));
    };

    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME);
      }
    };
  });
}

/**
 * Save wallpaper image blob to IndexedDB
 * @param blob Image blob (jpg, png, webp)
 */
export async function saveWallpaper(blob: Blob): Promise<void> {
  return new Promise(async (resolve, reject) => {
    try {
      const database = await initIndexedDB();
      const transaction = database.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const request = store.put(blob, 'currentWallpaper');

      request.onerror = () => {
        reject(new Error('Failed to save wallpaper'));
      };

      request.onsuccess = () => {
        resolve();
      };
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Retrieve wallpaper image blob from IndexedDB
 */
export async function getWallpaper(): Promise<Blob | null> {
  return new Promise(async (resolve, reject) => {
    try {
      const database = await initIndexedDB();
      const transaction = database.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);

      const request = store.get('currentWallpaper');

      request.onerror = () => {
        reject(new Error('Failed to retrieve wallpaper'));
      };

      request.onsuccess = () => {
        const result = request.result;
        resolve(result ?? null);
      };
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Delete wallpaper from IndexedDB
 */
export async function deleteWallpaper(): Promise<void> {
  return new Promise(async (resolve, reject) => {
    try {
      const database = await initIndexedDB();
      const transaction = database.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const request = store.delete('currentWallpaper');

      request.onerror = () => {
        reject(new Error('Failed to delete wallpaper'));
      };

      request.onsuccess = () => {
        resolve();
      };
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Convert blob to object URL for use as background image
 */
export function blobToObjectUrl(blob: Blob): string {
  return URL.createObjectURL(blob);
}

/**
 * Check if wallpaper exists
 */
export async function hasWallpaper(): Promise<boolean> {
  const wallpaper = await getWallpaper();
  return wallpaper !== null;
}
