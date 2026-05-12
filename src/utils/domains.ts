/**
 * Domain Utility Functions
 * Handles domain normalization, validation, and blocking rules
 */

export const DEFAULT_BLOCKED_DOMAINS = [
  'instagram.com',
  'youtube.com',
  'linkedin.com',
  'x.com',
  'twitter.com',
  'facebook.com',
  'reddit.com',
] as const;

function stripCommonSubdomain(domain: string): string {
  return domain.replace(/^(www|m)\./, '');
}

/**
 * Normalize a domain string for storage
 * - Convert to lowercase
 * - Trim whitespace
 * - Remove protocol (http://, https://)
 * - Remove path and query parameters
 * - Remove trailing slashes
 */
export function normalizeDomain(domain: string): string {
  // Trim whitespace
  let normalized = domain.trim().toLowerCase();

  // Remove protocol
  normalized = normalized.replace(/^(https?:\/\/)/, '');

  // Remove path and query
  normalized = normalized.split(/[/?#]/)[0];

  // Remove trailing slash
  normalized = normalized.replace(/\/$/, '');

  return normalized;
}

/**
 * Validate domain format
 * Must be a valid domain-like string
 */
export function isValidDomain(domain: string): boolean {
  if (!domain || domain.length === 0) {
    return false;
  }

  const normalized = normalizeDomain(domain);

  // Check basic domain pattern
  const domainRegex = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;
  return domainRegex.test(normalized);
}

/**
 * Check if a domain is already in the blocked list
 */
export function isDomainBlocked(domain: string, blockedList: string[]): boolean {
  const normalized = stripCommonSubdomain(normalizeDomain(domain));
  return blockedList.some(
    (blocked) => stripCommonSubdomain(normalizeDomain(blocked)) === normalized
  );
}

/**
 * Add a domain to the block list
 * Returns the normalized domain if successful, null if invalid
 */
export function addDomainToBlockList(
  domain: string,
  blockedList: string[]
): string | null {
  if (!isValidDomain(domain)) {
    return null;
  }

  const normalized = normalizeDomain(domain);

  // Check for duplicates
  if (isDomainBlocked(domain, blockedList)) {
    return null;
  }

  blockedList.push(normalized);
  return normalized;
}

/**
 * Remove a domain from the block list
 */
export function removeDomainFromBlockList(
  domain: string,
  blockedList: string[]
): boolean {
  const normalized = normalizeDomain(domain);
  const index = blockedList.findIndex(
    (blocked) => normalizeDomain(blocked) === normalized
  );

  if (index !== -1) {
    blockedList.splice(index, 1);
    return true;
  }

  return false;
}

/**
 * Get domain pattern variants for blocking
 * E.g., "youtube.com" -> ["youtube.com", "www.youtube.com", "m.youtube.com"]
 */
export function getDomainVariants(domain: string): string[] {
  const normalized = normalizeDomain(domain);
  const variants = [normalized];

  // Add www variant if not already present
  if (!normalized.startsWith('www.')) {
    variants.push(`www.${normalized}`);
  }

  // Add mobile variant
  if (!normalized.includes('m.')) {
    variants.push(`m.${normalized}`);
  }

  return variants;
}

/**
 * Split domain and subdomain
 * E.g., "www.youtube.com" -> { subdomain: "www", domain: "youtube.com" }
 */
export function splitDomain(
  fullDomain: string
): { subdomain: string | null; domain: string } {
  const normalized = normalizeDomain(fullDomain);
  const parts = normalized.split('.');

  if (parts.length > 2) {
    const subdomain = parts[0];
    const domain = parts.slice(1).join('.');
    return { subdomain, domain };
  }

  return { subdomain: null, domain: normalized };
}

/**
 * Check if two domains are equivalent
 */
export function domainsMatch(domain1: string, domain2: string): boolean {
  return normalizeDomain(domain1) === normalizeDomain(domain2);
}
