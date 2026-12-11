import { useEffect, useSyncExternalStore } from "react";

import { calendarSeason, type Season, seasonFor } from "./season";

// Varna's weather today, from Open-Meteo (free, no key).
const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=43.2141&longitude=27.9147&current=temperature_2m&daily=temperature_2m_mean&timezone=Europe%2FSofia&forecast_days=1";
const MAX_AGE = 30 * 60 * 1000;

type Weather = { now: number; mean: number; fetchedAt: number };

let weather: Weather | null = null;
let loading = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

async function refresh() {
  if (loading || (weather && Date.now() - weather.fetchedAt < MAX_AGE)) return;
  loading = true;
  try {
    const response = await fetch(URL);
    if (!response.ok) return;
    const data = (await response.json()) as {
      current?: { temperature_2m?: number };
      daily?: { temperature_2m_mean?: number[] };
    };
    const now = data.current?.temperature_2m;
    const mean = data.daily?.temperature_2m_mean?.[0] ?? now;
    if (typeof now !== "number" || typeof mean !== "number") return;
    weather = { now, mean, fetchedAt: Date.now() };
    for (const listener of listeners) listener();
  } catch {
    // Offline: the calendar season stays on screen.
  } finally {
    loading = false;
  }
}

/**
 * The season in Varna and the temperature now. The season follows today's average temperature;
 * until the weather arrives, or offline, it follows the calendar and `temperature` is undefined.
 */
export function useVarnaSeason(now: Date): { season: Season; temperature: number | undefined } {
  const current = useSyncExternalStore(subscribe, () => weather, () => weather);
  useEffect(() => {
    void refresh();
  }, [now]);
  return current
    ? { season: seasonFor(current.mean, now), temperature: Math.round(current.now) }
    : { season: calendarSeason(now), temperature: undefined };
}
