#!/usr/bin/env node
// Saves the public GitHub contribution calendar to src/data/github.json.
// Run: npm run github
// The deploy workflow runs it before each build. If GitHub can't be reached or
// changes its markup, this exits with an error and the last saved file is kept.

import { writeFile } from 'node:fs/promises'

const USER = 'sharmadevanshi147'
const OUT = new URL('../src/data/github.json', import.meta.url)

const res = await fetch(`https://github.com/users/${USER}/contributions`, {
  headers: { 'X-Requested-With': 'XMLHttpRequest' },
  signal: AbortSignal.timeout(20_000),
})
if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
const html = await res.text()

const counts = {}
for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)/g)) {
  counts[id] = parseInt(text.replace(/,/g, ''), 10) || 0 // "No contributions" → 0
}

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]
const days = [...html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)]
  .map(([tag]) => ({ date: attr(tag, 'data-date'), count: counts[attr(tag, 'id')], level: Number(attr(tag, 'data-level')) }))
  .filter(d => d.date)
  .sort((a, b) => a.date.localeCompare(b.date))

if (days.length < 300 || days.some(d => !Number.isInteger(d.count) || !Number.isInteger(d.level))) {
  throw new Error('Could not read the contribution calendar; GitHub may have changed its markup')
}

// One day per line keeps diffs readable
await writeFile(OUT, `{\n  "user": "${USER}",\n  "days": [\n${days.map(d => `    ${JSON.stringify(d)}`).join(',\n')}\n  ]\n}\n`)
console.log(`Saved ${days.length} days, ${days.reduce((n, d) => n + d.count, 0)} contributions`)
