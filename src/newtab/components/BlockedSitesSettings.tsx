import { useMemo, useState, type FormEvent } from 'react';
import { setSetting, type ExtensionSettings } from '@/storage/storage';
import {
  addDomainToBlockList,
  normalizeDomain,
  removeDomainFromBlockList,
} from '@/utils/domains';

interface BlockedSitesSettingsProps {
  settings: ExtensionSettings;
  onSettingsChange: (settings: ExtensionSettings) => void;
}

export default function BlockedSitesSettings({
  settings,
  onSettingsChange,
}: BlockedSitesSettingsProps) {
  const [domainInput, setDomainInput] = useState('');
  const [feedback, setFeedback] = useState('');
  const sortedDomains = useMemo(
    () => [...settings.blockedDomains].sort((left, right) => left.localeCompare(right)),
    [settings.blockedDomains]
  );

  async function handleAddDomain(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextDomains = [...settings.blockedDomains];
    const addedDomain = addDomainToBlockList(domainInput, nextDomains);

    if (!addedDomain) {
      const normalizedInput = normalizeDomain(domainInput);
      setFeedback(
        normalizedInput
          ? 'Use a valid domain and avoid duplicates like www. versions of an existing site.'
          : 'Enter a domain to block.'
      );
      return;
    }

    await setSetting('blockedDomains', nextDomains);
    onSettingsChange({ ...settings, blockedDomains: nextDomains });
    setDomainInput('');
    setFeedback(`${addedDomain} added to Focus Mode.`);
  }

  async function handleRemoveDomain(domain: string) {
    const nextDomains = [...settings.blockedDomains];
    const removed = removeDomainFromBlockList(domain, nextDomains);

    if (!removed) {
      setFeedback('That domain could not be removed.');
      return;
    }

    await setSetting('blockedDomains', nextDomains);
    onSettingsChange({ ...settings, blockedDomains: nextDomains });
    setFeedback(`${domain} removed from Focus Mode.`);
  }

  return (
    <section className="settings-section">
      <div className="section-heading">
        <div>
          <p className="section-title">Blocked sites</p>
          <p className="section-copy">
            Add domains you want redirected while Focus Mode is active.
          </p>
        </div>
        <span className="status-pill">{settings.blockedDomains.length} saved</span>
      </div>

      <form className="blocked-sites-form" onSubmit={handleAddDomain}>
        <label className="field-label" htmlFor="blocked-domain-input">
          Add domain
        </label>
        <div className="blocked-sites-entry">
          <input
            id="blocked-domain-input"
            className="text-input"
            onChange={(event) => setDomainInput(event.target.value)}
            placeholder="youtube.com"
            type="text"
            value={domainInput}
          />
          <button className="primary-button" type="submit">
            Add site
          </button>
        </div>
      </form>

      <ul className="blocked-sites-list">
        {sortedDomains.map((domain) => (
          <li className="blocked-site-item" key={domain}>
            <span className="blocked-site-domain">{domain}</span>
            <button
              className="ghost-button blocked-site-remove"
              onClick={() => handleRemoveDomain(domain)}
              type="button"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      {feedback ? <p className="helper-text">{feedback}</p> : null}
    </section>
  );
}
