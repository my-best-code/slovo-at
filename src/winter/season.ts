/** Идёт ли ещё зима: until — последний день снега, по времени Зальцбурга. */
export function inSeason(until: string | null | undefined, now: Date): boolean {
  if (!until) return false;
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Vienna' }).format(now) <= until;
}
