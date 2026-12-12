# Project rules

- The phone app lives in `expo/` (Expo Router). Tabs are defined once in `expo/lib/tabs.ts`; both tab layouts map over it. Why: Quick view and phones must not drift.
- Events live in `expo/lib/events.ts`, each with a `tone` (`day` or `night`) and the `seasons` it is on in; lists show only the current season's events. Why: one source for the lists, home and detail.
- Day and Night pages take their colours from `tonePalette(tone)` in `expo/lib/theme.ts`, not from the phone's appearance. Why: the Day page is always light and the Night page always dark.
- Every text the app shows is a `Localized` (`{ en, bg }`) from `expo/lib/i18n.ts` or `expo/lib/events.ts`, read with `useLanguage()`. Why: the app has an English and a Bulgarian version and neither may fall behind.
- The season rule is pure code in `expo/lib/season.ts` (tested in `season.test.ts`); `expo/lib/weather.ts` fetches Varna's weather and falls back to the calendar season. Why: the season must show offline and the rule must stay testable.
- The season whose events show comes from `useSeason()` in `expo/lib/seasonChoice.ts` (the person's pick, else the weather's season). Why: every page must agree on the season.
- The map is `expo/components/VarnaMap.tsx`: OpenStreetMap tiles drawn in JS with the maths in `expo/lib/map.ts` (tested), no native map module. Why: it works in Quick view and on phones without a rebuild or a map key.
- Each event has a `place` (coordinates); `venues()` in `expo/lib/events.ts` groups events by place for the map (pure grouping, tested, in `expo/lib/venues.ts`); the map shows `venues(season)` for the `useSeason()` season. Why: events in one building share one pin.
- Each event has a `price` in euro (0 = free) and the days it is on (`dayOffset` then `alsoOn`); show them only through `priceLabel()` and `scheduleOf()` in `expo/lib/events.ts` (formatting in `expo/lib/price.ts`, tested). Why: lists, the event page and both languages must show the same price and dates.
- Season colours (the chosen season option, price tags, the light at the top of a page) come from `seasonLook(season, colors)` in `expo/lib/theme.ts`, and the top-of-page light is drawn by `expo/components/SeasonSky.tsx`. Why: every page must take the same colour from the season, in its day or night version.
