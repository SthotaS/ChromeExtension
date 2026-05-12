import { useEffect, useState } from 'react';
import { formatTime } from '@/utils/date';

export default function LiveClock() {
  const [currentTime, setCurrentTime] = useState(() => formatTime());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(formatTime());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="clock-block" aria-live="polite">
      <p className="clock-label">Local time</p>
      <h1 className="clock-time">{currentTime}</h1>
    </div>
  );
}
