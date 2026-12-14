/** When a restaurant or bar is open, as 24-hour "HH:MM" opening and closing times. */
export type OpeningHours = {
  /** Monday to Friday. */
  weekdays: [open: string, close: string];
  /** Saturday and Sunday. */
  weekend: [open: string, close: string];
};

/** The opening and closing time on the day of `date`. */
export function hoursOn(hours: OpeningHours, date: Date): [open: string, close: string] {
  const day = date.getDay();
  return day === 0 || day === 6 ? hours.weekend : hours.weekdays;
}

/** "11:00–23:00". */
export function hoursText([open, close]: [open: string, close: string]): string {
  return `${open}–${close}`;
}
