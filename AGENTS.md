# Project rules

- The phone app lives in `expo/` (Expo Router). Tabs are defined once in `expo/lib/tabs.ts`; both tab layouts map over it. Why: Quick view and phones must not drift.
- Events live in `expo/lib/events.ts`, each with a `tone` (`day` or `night`). Why: one source for the lists, home and detail.
- Day and Night pages take their colours from `tonePalette(tone)` in `expo/lib/theme.ts`, not from the phone's appearance. Why: the Day page is always light and the Night page always dark.
