import { PERSON, PHOTOS, asset } from '../../data/content'

/* Everything the home page shows, so nothing pops in after the reveal.
   Case-study images are left out: they load when a case study is opened. */
const IMAGES = [
  PERSON.portrait,
  asset('img/goodreads/goodreads-screen-dashboard.webp'),
  asset('img/goodreads/goodreads-screen-discover.webp'),
  asset('img/balnce/balnce-home.webp'),
  asset('img/misc/flower-kitty.webp'),
  ...PHOTOS.map(p => p.src),
]

const FONTS = [
  '800 1em "Bricolage Grotesque"',
  'italic 400 1em "Fraunces"',
  '400 1em "DM Sans"',
  '400 1em "DM Mono"',
]

const loadImage = src => new Promise(resolve => {
  const img = new Image()
  img.onload = img.onerror = resolve
  img.src = src
})

/* Calls onProgress(0..1) as files finish. A file that fails still counts, so
   one bad image can never hold the site closed. */
export function preloadHome(onProgress) {
  const jobs = [
    ...IMAGES.map(loadImage),
    ...FONTS.map(f => document.fonts?.load(f) ?? Promise.resolve()),
    import('../BriefToExperience/BriefToExperience'),
  ]
  let done = 0
  jobs.forEach(job => Promise.resolve(job).catch(() => {}).then(() => onProgress(++done / jobs.length)))
}
