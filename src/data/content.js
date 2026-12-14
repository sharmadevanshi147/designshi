/*
  Shared copy for the hero, projects, photo strip and case studies.
  Edit words and numbers here; components only handle layout.
*/

const BASE = import.meta.env.BASE_URL // '/designshi/'
export const asset = p => `${BASE}${p.replace(/^\//, '')}`

export const PERSON = {
  name: 'Devanshi Sharma',
  email: 'designshi186@gmail.com',
  resume: asset('resume.pdf'),
  portrait: asset('img/misc/hero-portrait.webp'),
}

/* Headline numbers. Each one is backed by the Experience section. */
export const METRICS = [
  { value: '1M+', label: 'lives managed through workflows I design for' },
  { value: '70%', label: 'less feature-configuration time after the onboarding revamp' },
  { value: '200+', label: 'UX bugs raised and tracked across 8+ modules' },
  { value: '10+', label: 'workflows shipped as React code with AI' },
]

/*
  tint / ink: accent on dark surfaces / readable accent on light ones.
*/
export const PROJECTS = [
  {
    slug: 'foldhealth',
    num: '01',
    name: 'Fold Health',
    kicker: 'Enterprise B2B SaaS',
    year: '2024 — Now',
    title: 'Hundreds of clicks, down to one.',
    blurb:
      'Two years making a dense healthcare platform easier to run: faster setup, reusable teams, AI-assisted workflows and analytics people can act on.',
    stats: [
      { value: '1M+', label: 'lives managed' },
      { value: '70%', label: 'less config time' },
      { value: '25+', label: 'end-to-end workflows' },
    ],
    reel: 'fold',
    tint: '#EA5DB4',
    ink: '#B3247F',
  },
  {
    slug: 'goodreads',
    num: '02',
    name: 'Goodreads',
    kicker: 'Self-directed redesign',
    year: '2024',
    title: 'Readers called it “boring”. I took that personally.',
    blurb:
      'A research-led redesign of the world’s biggest reading community, from a heuristic teardown to a custom component library and 14 rebuilt screens.',
    stats: [
      { value: '14', label: 'screens rebuilt' },
      { value: '#1', label: 'feeling was “bored”' },
      { value: '1', label: 'component library' },
    ],
    reel: 'goodreads',
    tint: '#F5B83D',
    ink: '#8A5406',
  },
  {
    slug: 'balnce',
    num: '03',
    name: 'Balnce',
    kicker: 'Hackathon · MLH Track Award nominee',
    year: 'April 2024',
    title: 'An app that pays you to put your phone down.',
    blurb:
      'Designed and partly built at North India’s largest hackathon. Screen-time goals, focus sessions and coins you can spend on real rewards.',
    stats: [
      { value: '24h', label: 'idea to demo' },
      { value: '2', label: 'judging rounds' },
      { value: 'MLH', label: 'track award nominee' },
    ],
    reel: 'balnce',
    tint: '#FF6A3D',
    ink: '#AD3A12',
  },
]

/* The photo strip. alt = what's in the photo, note = the design thought it sparks. */
export const PHOTOS = [
  { alt: 'City street at dusk beside a raised metro line', note: 'One glowing sign in a dark street. That’s visual hierarchy.' },
  { alt: 'Pale sun through haze above layered hills', note: 'Depth without a single drop shadow.' },
  { alt: 'Black and tan dog resting by a blue gate', note: 'Always design for whoever is waiting at the door.' },
  { alt: 'Warm chandelier in a dim, curtained room', note: 'Light one thing well and the room explains itself.' },
  { alt: 'Lit IIITD tower sign against a black sky', note: 'Contrast does the wayfinding.' },
  { alt: 'Red traffic lights over a lit colonnade at dusk', note: 'Three colours, no manual, understood everywhere.' },
  { alt: 'Tree-lined footpath disappearing into the distance', note: 'A good flow only ever shows you the next step.' },
  { alt: 'Steam rising from a mug under a Barista sign', note: 'Feedback you can see before you touch it.' },
  { alt: 'Last sunlight burning through the treetops', note: 'The best moments are small and easy to miss.' },
  { alt: 'Ginger cat curled up inside a clear plastic bag', note: 'Users will always find their own use for things.' },
  { alt: 'Tabby kitten looking straight at the camera', note: 'Eye contact: still the strongest call to action.' },
  { alt: 'Smiling mushroom plush toys on a shelf', note: 'Two dots and a curve are enough to feel something.' },
  { alt: 'Dome strung with fairy lights under a crescent moon', note: 'Many tiny details, one clear shape.' },
  { alt: 'Aisle of lit marigold drapes and chandeliers', note: 'Onboarding should feel like this.' },
  { alt: 'Glass of chai on a ledge beside a river', note: 'Some problems only get solved away from the screen.' },
].map((p, i) => {
  const n = String(i + 1).padStart(2, '0')
  return { ...p, n, src: asset(`img/scrapbook/photo-${n}.webp`) }
})

/* Latest first. The section numbers the chapters from this order. */
export const EXPERIENCE = [
  {
    company: 'Fold Health',
    role: 'Product UX Designer',
    period: 'Oct 2024 – Present',
    mode: 'Onsite, Pune',
    current: true,
    points: [
      'Revamped onboarding and implementation workflows, cutting up to 70% of feature-configuration time.',
      'Shipped 10+ workflows as AI-assisted React front-end code, shortening the path from design to dev.',
      'Redesigned 25+ end-to-end workflows and 50+ enhancements, including AI-agent workflows and a digital insurance ID.',
      'Ran heuristic audits across 8+ modules, raising and tracking 200+ UX bugs.',
      'Expanded the design system with new components and layout templates, and worked on 5+ analytics reports.',
      'Handled white-label reviews and design conversations with major clients, on workflows covering 1M+ lives.',
    ],
  },
  {
    company: 'Quickprism',
    role: 'UX Designer',
    period: 'Jan 2024 – Jun 2024',
    mode: 'Hybrid',
    points: [
      'Ran research with 20+ participants to steer wireframes and prototypes.',
      'Designed 100+ interfaces through iterative design and usability testing.',
    ],
  },
  {
    company: 'Cyquent Inc.',
    role: 'UX Designer, Contract',
    period: 'Oct 2023 – Jan 2024',
    mode: 'Remote',
    points: [
      'Led design of a 15+ page website from client feedback with consistent branding.',
      'Set up a design system that cut design time and kept visuals consistent.',
    ],
  },
  {
    company: 'Sellular Student Networks',
    role: 'UX Design Intern',
    period: 'Jul 2023 – Sep 2023',
    mode: 'Remote',
    points: ['UI-tested 30+ screens and streamlined flows for engagement.'],
  },
]

export const EDUCATION = [{ title: 'B.Tech, Information Technology', place: 'GTBIT, Delhi' }]

export const CERTS = [
  { title: 'Intro to UX Design', place: 'Georgia Tech' },
  { title: 'CS50x', place: 'Harvard University' },
  { title: 'Advanced UI/UX in Figma', place: 'Udemy' },
  { title: 'Responsive Web Design', place: 'freeCodeCamp' },
]

export const LEADERSHIP = [
  {
    title: 'President, Swaas Eco-Tech Society',
    detail: 'Secured a Bisleri “Bottles for Change” collaboration, cutting our footprint by 100+ kg of plastic. 2022–23',
  },
  { title: 'General Secretary, IEEE CS Chapter', detail: 'Mentored 30+ students in UX. 2023–24' },
]

/* Grouped so it can be scanned in a few seconds */
export const SKILLS = [
  { group: 'Design', items: ['Design systems', 'Information architecture', 'User flows', 'Wireframing', 'High-fidelity UI', 'Enterprise workflows', 'Consumer apps'] },
  { group: 'Research', items: ['User research', 'Heuristic audits', 'Usability testing', 'Problem solving'] },
  { group: 'AI', items: ['AI-based UX development', 'AI experimentation', 'Rapid prototyping', 'Claude Code'] },
  { group: 'Build', items: ['Figma', 'React', 'HTML · CSS · JS'] },
]
