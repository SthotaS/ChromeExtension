import { useEffect, useState } from 'react';
import { formatTime } from '@/utils/date';
import { getActiveDailyFocus } from '@/utils/focusReset';
import { getMessageByDay } from '@/utils/motivation';
import './styles/blocked.css';

export default function BlockedPage() {
  const [focus, setFocus] = useState<string>('');
  const [currentTime, setCurrentTime] = useState(() => formatTime());

  useEffect(() => {
    const loadData = async () => {
      const dailyFocus = await getActiveDailyFocus();
      setFocus(dailyFocus?.focusText || 'Remember what matters most today.');
    };

    loadData();
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(formatTime());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const handleGoBack = () => {
    window.history.back();
  };

  const handleOpenDashboard = () => {
    const newTabPath =
      chrome.runtime.getManifest().chrome_url_overrides?.newtab ?? 'src/newtab/index.html';
    window.location.href = chrome.runtime.getURL(newTabPath);
  };

  return (
    <div className="blocked-page">
      <div className="blocked-overlay" />
      <div className="blocked-content">
        <div className="blocked-meta">
          <span className="blocked-pill">Focus Mode is active</span>
          <span className="blocked-time">{currentTime}</span>
        </div>

        <h1>Stay with your focus.</h1>
        <p className="blocked-copy">
          This site can wait. Come back to the thing you decided matters most today.
        </p>

        <div className="focus-box">
          <p className="blocked-label">Today&apos;s focus</p>
          <p className="focus-text">{focus}</p>
        </div>

        <p className="motivation">{getMessageByDay()}</p>

        <div className="blocked-actions">
          <button className="btn-back" onClick={handleGoBack}>
            Go back
          </button>
          <button className="btn-secondary" onClick={handleOpenDashboard}>
            Open dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
