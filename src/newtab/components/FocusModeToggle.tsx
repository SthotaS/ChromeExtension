import { setSetting, type ExtensionSettings } from '@/storage/storage';

interface FocusModeToggleProps {
  settings: ExtensionSettings;
  onSettingsChange: (settings: ExtensionSettings) => void;
}

export default function FocusModeToggle({
  settings,
  onSettingsChange,
}: FocusModeToggleProps) {
  async function handleToggle() {
    const nextValue = !settings.focusModeEnabled;
    await setSetting('focusModeEnabled', nextValue);
    onSettingsChange({ ...settings, focusModeEnabled: nextValue });
  }

  return (
    <section className="focus-mode-card" aria-labelledby="focus-mode-title">
      <div className="focus-mode-header">
        <div>
          <p className="section-label">Focus Mode</p>
          <h3 id="focus-mode-title">
            {settings.focusModeEnabled ? 'Blocking distractions is on' : 'Blocking distractions is off'}
          </h3>
        </div>
        <span
          className={`status-pill${settings.focusModeEnabled ? ' status-pill--active' : ''}`}
        >
          {settings.focusModeEnabled ? 'On' : 'Off'}
        </span>
      </div>

      <p className="focus-mode-copy">
        {settings.focusModeEnabled
          ? `Redirecting ${settings.blockedDomains.length} saved sites to your focus screen.`
          : 'Turn it on when you want distracting sites redirected to a gentle reminder.'}
      </p>

      <button
        aria-pressed={settings.focusModeEnabled}
        className={`toggle-button${settings.focusModeEnabled ? ' toggle-button--enabled' : ''}`}
        onClick={handleToggle}
        type="button"
      >
        <span className="toggle-track">
          <span className="toggle-thumb" />
        </span>
        <span className="toggle-text">
          Focus Mode: {settings.focusModeEnabled ? 'On' : 'Off'}
        </span>
      </button>
    </section>
  );
}
