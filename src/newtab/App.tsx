import { useEffect, useState } from 'react';
import DailyFocus from '@/newtab/components/DailyFocus';
import FocusModeToggle from '@/newtab/components/FocusModeToggle';
import Greeting from '@/newtab/components/Greeting';
import LiveClock from '@/newtab/components/LiveClock';
import Motivation from '@/newtab/components/Motivation';
import SettingsPanel from '@/newtab/components/SettingsPanel';
import TaskList from '@/newtab/components/TaskList';
import Wallpaper from '@/newtab/components/Wallpaper';
import {
  DEFAULT_SETTINGS,
  getTasks,
  initializeStorage,
  getSettings,
  type DailyFocus as DailyFocusRecord,
  type ExtensionSettings,
  type Task,
} from '@/storage/storage';
import { getActiveDailyFocus } from '@/utils/focusReset';
import './styles/global.css';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<ExtensionSettings>(DEFAULT_SETTINGS);
  const [dailyFocus, setDailyFocus] = useState<DailyFocusRecord | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [wallpaperVersion, setWallpaperVersion] = useState(0);

  useEffect(() => {
    async function bootstrap() {
      await initializeStorage();

      const [loadedSettings, loadedFocus, loadedTasks] = await Promise.all([
        getSettings(),
        getActiveDailyFocus(),
        getTasks(),
      ]);

      setSettings(loadedSettings);
      setDailyFocus(loadedFocus);
      setTasks(loadedTasks);
      setIsReady(true);
    }

    bootstrap().catch((error) => {
      console.error('Failed to bootstrap Personal Focus:', error);
    });
  }, []);

  if (!isReady) {
    return <div className="loading-screen">Loading your focus space...</div>;
  }

  function handleSettingsChange(nextSettings: ExtensionSettings) {
    if (
      settings.wallpaperMeta.storageType !== nextSettings.wallpaperMeta.storageType ||
      settings.wallpaperMeta.updatedAt !== nextSettings.wallpaperMeta.updatedAt
    ) {
      setWallpaperVersion((current) => current + 1);
    }

    setSettings(nextSettings);
  }

  return (
    <>
      <div className="app-shell">
        <Wallpaper version={wallpaperVersion} />
        <div className="wallpaper-overlay" />

        <main className="dashboard">
          <header className="dashboard-top">
            <Greeting userName={settings.userName} />
            <button
              aria-label="Open settings"
              className="icon-button settings-trigger"
              onClick={() => setIsSettingsOpen(true)}
              type="button"
            >
              Settings
            </button>
          </header>

          <section className="dashboard-center">
            <LiveClock />
            <Motivation />
            <DailyFocus focus={dailyFocus} onFocusChange={setDailyFocus} />
          </section>

          <section className="dashboard-bottom" aria-label="Tasks and dashboard notes">
            <TaskList onTasksChange={setTasks} tasks={tasks} />

            <div className="dashboard-side-column">
              <FocusModeToggle
                onSettingsChange={handleSettingsChange}
                settings={settings}
              />

              <article className="info-card">
                <p className="section-label">Profile snapshot</p>
                <h3>{settings.userName ? settings.userName : 'Set your name in settings'}</h3>
                <p>
                  {settings.userName
                    ? 'Your greeting updates instantly across the dashboard.'
                    : 'Add a name to make each new tab feel a little more personal.'}
                </p>
              </article>

              <article className="info-card">
                <p className="section-label">Wallpaper status</p>
                <h3>
                  {settings.wallpaperMeta.storageType === 'indexeddb'
                    ? 'Custom wallpaper active'
                    : 'Default calming gradient'}
                </h3>
                <p>
                  {settings.wallpaperMeta.storageType === 'indexeddb'
                    ? 'Swap it any time from settings without losing your dashboard state.'
                    : 'Upload your own image whenever you want a more personal backdrop.'}
                </p>
              </article>
            </div>
          </section>
        </main>
      </div>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSettingsChange={handleSettingsChange}
        settings={settings}
        wallpaperVersion={wallpaperVersion}
      />
    </>
  );
}
