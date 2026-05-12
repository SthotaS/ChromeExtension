import { useEffect, useState, type FormEvent } from 'react';
import BlockedSitesSettings from '@/newtab/components/BlockedSitesSettings';
import { setSetting, type ExtensionSettings } from '@/storage/storage';
import WallpaperUpload from '@/newtab/components/WallpaperUpload';

interface SettingsPanelProps {
  isOpen: boolean;
  settings: ExtensionSettings;
  wallpaperVersion: number;
  onClose: () => void;
  onSettingsChange: (settings: ExtensionSettings) => void;
}

export default function SettingsPanel({
  isOpen,
  settings,
  wallpaperVersion,
  onClose,
  onSettingsChange,
}: SettingsPanelProps) {
  const [nameInput, setNameInput] = useState(settings.userName);
  const [nameStatus, setNameStatus] = useState('');

  useEffect(() => {
    setNameInput(settings.userName);
  }, [settings.userName]);

  if (!isOpen) {
    return null;
  }

  async function handleSaveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextName = nameInput.trim();

    await setSetting('userName', nextName);
    onSettingsChange({ ...settings, userName: nextName });
    setNameStatus('Name saved.');
  }

  function handleWallpaperChange(wallpaperMeta: ExtensionSettings['wallpaperMeta']) {
    onSettingsChange({ ...settings, wallpaperMeta });
  }

  return (
    <div className="settings-shell" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <button className="settings-backdrop" onClick={onClose} type="button" aria-label="Close settings" />
      <aside className="settings-panel">
        <div className="settings-header">
          <div>
            <p className="eyebrow">Personalize</p>
            <h3 id="settings-title">Settings</h3>
          </div>
          <button className="icon-button" onClick={onClose} type="button" aria-label="Close settings">
            ×
          </button>
        </div>

        <form className="settings-section" onSubmit={handleSaveName}>
          <div className="section-heading">
            <div>
              <p className="section-title">Profile</p>
              <p className="section-copy">Add your name so the greeting feels personal.</p>
            </div>
          </div>

          <label className="field-label" htmlFor="settings-name">
            Name
          </label>
          <input
            id="settings-name"
            className="text-input"
            maxLength={40}
            onChange={(event) => setNameInput(event.target.value)}
            placeholder="Your name"
            type="text"
            value={nameInput}
          />
          <div className="settings-actions">
            <button className="primary-button" type="submit">
              Save name
            </button>
            {nameStatus ? <p className="helper-text">{nameStatus}</p> : null}
          </div>
        </form>

        <WallpaperUpload
          onWallpaperChange={handleWallpaperChange}
          version={wallpaperVersion}
          wallpaperMeta={settings.wallpaperMeta}
        />

        <BlockedSitesSettings
          onSettingsChange={onSettingsChange}
          settings={settings}
        />
      </aside>
    </div>
  );
}
