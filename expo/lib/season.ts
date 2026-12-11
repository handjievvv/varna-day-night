export type Season = "winter" | "spring" | "summer" | "autumn";

/** A day whose average is this cold or colder is winter. */
export const WINTER_BELOW = 7;
/** A day whose average is this warm or warmer is summer. */
export const SUMMER_FROM = 20;

/** The season by the calendar alone, used until the weather is known. */
export function calendarSeason(date: Date): Season {
  const month = date.getMonth();
  if (month === 11 || month <= 1) return "winter";
  if (month <= 4) return "spring";
  if (month <= 7) return "summer";
  return "autumn";
}

/**
 * The season the weather makes it: a cold day is winter and a hot day is summer whatever the month.
 * A mild day is spring in the first half of the year and autumn in the second.
 */
export function seasonFor(meanTemperature: number, date: Date): Season {
  if (meanTemperature <= WINTER_BELOW) return "winter";
  if (meanTemperature >= SUMMER_FROM) return "summer";
  return date.getMonth() <= 5 ? "spring" : "autumn";
}
