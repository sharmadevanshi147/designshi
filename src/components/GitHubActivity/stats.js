/* Longest run of truthy values, and the run still alive at the end.
   `grace` lets the last entry be empty: today or this week isn't over yet. */
export function streaks(active) {
  let longest = 0
  let run = 0
  for (const a of active) {
    run = a ? run + 1 : 0
    longest = Math.max(longest, run)
  }
  let end = active.length - 1
  if (end >= 0 && !active[end]) end--
  let current = 0
  while (end >= 0 && active[end]) { current++; end-- }
  return { longest, current }
}

/* Calendar columns, Sunday first. GitHub's calendar always starts on a Sunday. */
export function toWeeks(days) {
  const weeks = []
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7))
  return weeks
}

export function summarise(days) {
  const weeks = toWeeks(days)
  return {
    weeks,
    total: days.reduce((n, d) => n + d.count, 0),
    activeDays: days.filter(d => d.count > 0).length,
    daily: streaks(days.map(d => d.count > 0)),
    weekly: streaks(weeks.map(w => w.some(d => d.count > 0))),
  }
}
