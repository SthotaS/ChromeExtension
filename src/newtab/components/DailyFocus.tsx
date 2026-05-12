import { useEffect, useState, type FormEvent } from 'react';
import { clearDailyFocus, type DailyFocus as DailyFocusRecord } from '@/storage/storage';
import { formatDateReadable, getTodayString } from '@/utils/date';
import { saveTodayFocus } from '@/utils/focusReset';

interface DailyFocusProps {
  focus: DailyFocusRecord | null;
  onFocusChange: (focus: DailyFocusRecord | null) => void;
}

export default function DailyFocus({ focus, onFocusChange }: DailyFocusProps) {
  const [draft, setDraft] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!focus) {
      setDraft('');
      setIsEditing(false);
      return;
    }

    setDraft(focus.focusText);
  }, [focus]);

  const showPrompt = !focus || isEditing;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextValue = draft.trim();
    if (!nextValue) {
      return;
    }

    const savedFocus = await saveTodayFocus(nextValue);
    onFocusChange(savedFocus);
    setDraft(savedFocus.focusText);
    setIsEditing(false);
  }

  async function handleClear() {
    await clearDailyFocus();
    onFocusChange(null);
    setDraft('');
    setIsEditing(false);
  }

  return (
    <section className="focus-card">
      <p className="section-label">Today&apos;s main focus</p>
      <p className="focus-date">{formatDateReadable(getTodayString())}</p>

      {showPrompt ? (
        <form className="focus-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="daily-focus-input">
            What is your main focus today?
          </label>
          <input
            id="daily-focus-input"
            className="focus-input"
            maxLength={120}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="What is your main focus today?"
            type="text"
            value={draft}
          />
          <div className="focus-actions">
            <button className="primary-button" type="submit">
              Save focus
            </button>
            {focus ? (
              <button
                className="secondary-button"
                onClick={() => {
                  setDraft(focus.focusText);
                  setIsEditing(false);
                }}
                type="button"
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      ) : (
        <>
          <p className="focus-value">{focus.focusText}</p>
          <div className="focus-actions">
            <button
              className="secondary-button"
              onClick={() => setIsEditing(true)}
              type="button"
            >
              Edit
            </button>
            <button className="ghost-button" onClick={handleClear} type="button">
              Clear
            </button>
          </div>
        </>
      )}
    </section>
  );
}
