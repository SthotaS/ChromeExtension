/**
 * Background Service Worker
 * Handles storage updates, blocking rules, and extension-wide logic
 */

import { disableBlockingRules, enableBlockingRules } from '@/utils/blockingRules';
import { getSettings, initializeStorage } from '@/storage/storage';

async function syncBlockingRules(): Promise<void> {
  const settings = await getSettings();

  if (settings.focusModeEnabled) {
    await enableBlockingRules(settings.blockedDomains);
    return;
  }

  await disableBlockingRules();
}

// Initialize storage on extension startup
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed, initializing storage...');
  initializeStorage()
    .then(() => syncBlockingRules())
    .catch((error) => {
      console.error('Failed to initialize storage:', error);
    });
});

chrome.runtime.onStartup.addListener(() => {
  syncBlockingRules().catch((error) => {
    console.error('Failed to sync blocking rules on startup:', error);
  });
});

// Listen for storage changes and update blocking rules if needed
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== 'local') return;

  if (changes.settings) {
    const oldSettings = changes.settings.oldValue;
    const newSettings = changes.settings.newValue;

    if (
      oldSettings?.focusModeEnabled !== newSettings?.focusModeEnabled ||
      JSON.stringify(oldSettings?.blockedDomains ?? []) !==
        JSON.stringify(newSettings?.blockedDomains ?? [])
    ) {
      syncBlockingRules().catch((error) => {
        console.error('Failed to sync blocking rules after settings change:', error);
      });
    }
  }
});
