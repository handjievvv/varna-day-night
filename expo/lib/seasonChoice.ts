import { useSyncExternalStore } from "react";

import type { Season } from "./season";
import { useVarnaSeason } from "./weather";

// The season the person picked; null follows the weather in Varna.
let choice: Season | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function chooseSeason(season: Season) {
  if (season === choice) return;
  choice = season;
  for (const listener of listeners) listener();
}

/** The season whose events are shown: the one picked, or the one the weather makes it until someone picks. */
export function useSeason(now: Date): Season {
  const picked = useSyncExternalStore(subscribe, () => choice, () => choice);
  const { season } = useVarnaSeason(now);
  return picked ?? season;
}
