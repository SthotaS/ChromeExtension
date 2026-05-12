import {
  clearDailyFocus,
  getDailyFocus,
  setDailyFocus,
  type DailyFocus,
} from '@/storage/storage';
import { getTodayString } from '@/utils/date';

export function isFocusExpired(focus: DailyFocus | null): boolean {
  if (!focus) {
    return true;
  }

  return focus.focusDate !== getTodayString();
}

export async function getActiveDailyFocus(): Promise<DailyFocus | null> {
  const focus = await getDailyFocus();

  if (isFocusExpired(focus)) {
    await clearDailyFocus();
    return null;
  }

  return focus;
}

export async function saveTodayFocus(focusText: string): Promise<DailyFocus> {
  const focus: DailyFocus = {
    focusText: focusText.trim(),
    focusDate: getTodayString(),
  };

  await setDailyFocus(focus);
  return focus;
}

export async function clearExpiredFocus(): Promise<void> {
  const focus = await getDailyFocus();

  if (isFocusExpired(focus)) {
    await clearDailyFocus();
  }
}
