/**
 * Blocking Rules Utility
 * Generates declarativeNetRequest rules for Manifest V3
 */

import { getDomainVariants, normalizeDomain } from '@/utils/domains';

type DeclarativeNetRequestRule = chrome.declarativeNetRequest.Rule;

function getBlockedPagePath(): string {
  const manifest = chrome.runtime.getManifest();
  const newTabPath = manifest.chrome_url_overrides?.newtab;

  if (newTabPath) {
    return newTabPath.replace('/newtab/index.html', '/blocked/index.html');
  }

  const serviceWorkerPath =
    manifest.background && 'service_worker' in manifest.background
      ? manifest.background.service_worker
      : undefined;
  if (serviceWorkerPath?.startsWith('dist/')) {
    return 'dist/src/blocked/index.html';
  }

  return 'src/blocked/index.html';
}

function getBlockedPageUrl(): string {
  return chrome.runtime.getURL(getBlockedPagePath());
}

function getUniqueBlockedDomains(blockedDomains: string[]): string[] {
  const uniqueDomains = new Set<string>();

  blockedDomains.forEach((domain) => {
    getDomainVariants(normalizeDomain(domain)).forEach((variant) => {
      uniqueDomains.add(variant);
    });
  });

  return [...uniqueDomains];
}

/**
 * Generate rules from a list of blocked domains
 * Creates redirect rules to blocked.html for each domain
 */
export function generateBlockingRules(blockedDomains: string[]): DeclarativeNetRequestRule[] {
  return getUniqueBlockedDomains(blockedDomains).map((domain, index) =>
    generateRuleForDomain(domain, index + 1)
  );
}

/**
 * Update Chrome declarativeNetRequest rules
 * This requires proper permissions in manifest.json
 */
export async function updateDeclarativeNetRequestRules(
  rules: DeclarativeNetRequestRule[]
): Promise<void> {
  try {
    // First, get existing rule IDs to remove them
    const existingRules = await chrome.declarativeNetRequest.getSessionRules();
    const existingIds = existingRules.map((rule) => rule.id);

    // Remove all existing rules
    if (existingIds.length > 0) {
      await chrome.declarativeNetRequest.updateSessionRules({
        removeRuleIds: existingIds,
      });
    }

    // Add new rules if any
    if (rules.length > 0) {
      await chrome.declarativeNetRequest.updateSessionRules({
        addRules: rules,
      });
    }

    console.log(`Updated ${rules.length} blocking rules`);
  } catch (error) {
    console.error('Failed to update blocking rules:', error);
    throw error;
  }
}

/**
 * Enable blocking rules when Focus Mode is ON
 */
export async function enableBlockingRules(blockedDomains: string[]): Promise<void> {
  const rules = generateBlockingRules(blockedDomains);
  await updateDeclarativeNetRequestRules(rules);
}

/**
 * Disable all blocking rules when Focus Mode is OFF
 */
export async function disableBlockingRules(): Promise<void> {
  await updateDeclarativeNetRequestRules([]);
}

/**
 * Generate rule for a single domain
 */
export function generateRuleForDomain(
  domain: string,
  ruleId: number
): DeclarativeNetRequestRule {
  return {
    id: ruleId,
    priority: 1,
    action: {
      type: chrome.declarativeNetRequest.RuleActionType.REDIRECT,
      redirect: {
        url: getBlockedPageUrl(),
      },
    },
    condition: {
      requestDomains: [domain],
      resourceTypes: [chrome.declarativeNetRequest.ResourceType.MAIN_FRAME],
      isUrlFilterCaseSensitive: false,
    },
  };
}
