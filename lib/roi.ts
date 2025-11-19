export function calcROI({
  tickets,
  minutes,
  wage,
  autoPct,
}: {
  tickets: number;
  minutes: number;
  wage: number;
  autoPct: number;
}) {
  const clamp = (n: number, min: number, max: number) =>
    Math.min(Math.max(Number(n) || 0, min), max);

  const t = clamp(tickets, 0, 1e7);
  const m = clamp(minutes, 0, 240);
  const w = clamp(wage, 0, 1000);
  const a = clamp(autoPct, 0, 90);

  const monthlyHours = (t * m) / 60;
  const hoursSavedMo = monthlyHours * (a / 100);
  const hoursSavedYr = Math.round(hoursSavedMo * 12);
  const costSavedYr = Math.round(hoursSavedYr * w);

  return { hoursSavedYr, costSavedYr };
}

