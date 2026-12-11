# Project rules

- The phone app lives in `expo/` (Expo Router). Tabs are defined once in `expo/lib/tabs.ts`; both tab layouts map over it. Why: Quick view and phones must not drift.
- Events live in `expo/lib/events.ts`, each with a `tone` (`day` or `night`). Why: one source for the lists, home and detail.
- Day and Night pages take their colours from `tonePalette(tone)` in `expo/lib/theme.ts`, not from the phone's appearance. Why: the Day page is always light and the Night page always dark.
- Every text the app shows is a `Localized` (`{ en, bg }`) from `expo/lib/i18n.ts` or `expo/lib/events.ts`, read with `useLanguage()`. Why: the app has an English and a Bulgarian version and neither may fall behind.
