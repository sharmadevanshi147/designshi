import { asset } from './content'

/*
  Case-study content. Each study is a list of sections made of typed blocks,
  rendered by pages/CaseStudy. Block types:
    p · h · list · img · gallery · pao (problem/approach/outcome) · cols · quote
*/

const gr = f => asset(`img/goodreads/${f}.webp`)
const fh = f => asset(`img/foldhealth/${f}.webp`)
const bl = f => asset(`img/balnce/${f}.webp`)

export const CASE_STUDIES = {
  foldhealth: {
    meta: [
      ['Role', 'Product UX Designer'],
      ['Timeline', 'Oct 2024 — Now'],
      ['Team', 'Product owners, engineering, implementation'],
      ['Tools', 'Figma, Claude Code, React'],
    ],
    tldr: [
      'Designed provider, admin and patient workflows on a value-based-care platform used for 1M+ patient lives.',
      'Revamped onboarding and implementation flows, cutting up to 70% of feature-configuration time.',
      'Shipped 10+ workflows as AI-assisted React code and ran heuristic audits that raised 200+ UX bugs.',
    ],
    sections: [
      {
        id: 'platform',
        label: 'Context',
        title: 'A platform for care that doesn’t wait for the next visit',
        blocks: [
          { t: 'p', text: 'Fold Health helps US care teams move from reactive, visit-based care to proactive, continuous care, so providers can look after larger patient populations without losing the person in the data. The platform covers:' },
          { t: 'list', items: [
            'Care-team collaboration and communication',
            'Patient engagement: mobile app, messaging, reminders, forms',
            'Workflow and clinical-operations automation',
            'Population health and risk management',
            'EHR integrations, care management and quality-metric tracking',
          ] },
          { t: 'img', src: fh('foldhealth-cover'), alt: 'Fold Health product illustration: care-plan progress, patient status, quick actions and an automation flow around a provider', w: 2000, h: 1141 },
        ],
      },
      {
        id: 'process',
        label: 'Process',
        title: 'How I work on enterprise healthcare',
        blocks: [
          { t: 'p', text: 'Product owners define requirements before they reach design. My job is to pressure-test them from the user’s side: find the gaps, then turn business rules into flows a busy clinician or admin can get through without thinking.' },
          { t: 'cols', items: [
            { label: '01 · Unpack', text: 'Document every detail of the requirement as user stories, edge cases and process flows before opening Figma.' },
            { label: '02 · Sketch', text: 'Rough interaction flows to validate the experience with stakeholders early, while changes are cheap.' },
            { label: '03 · Make it real', text: 'High-fidelity Figma, or a working prototype built with Claude, so reviews happen on something that actually behaves like the product.' },
          ] },
        ],
      },
      {
        id: 'insurance-id',
        label: 'Story 01',
        title: 'Digital insurance IDs in the patient’s pocket',
        blocks: [
          { t: 'pao',
            problem: 'A client wanted patients to pull up their insurance ID card in the Fold Patient App for faster check-ins and easy pharmacy benefits. Simple ask, messy system: every field on the card came from a different source. Some were set by admins in Plan Configuration, others came from backend-generated files.',
            approach: 'I learned the insurance domain first: the terminology, what each data point means and how it’s generated and maintained. That map separated admin-configurable fields from backend-managed ones. On the provider side I designed an Insurance ID Definition workflow with a live card preview, client-branded themes and preset themes for third-party administrators (TPAs).',
            outcome: 'Admins see exactly what patients will see while they configure. Subscribers and their dependents get front-and-back cards under “My Insurance IDs”, whenever they need them.',
          },
          { t: 'img', src: fh('foldhealth-key-work-1'), alt: 'New Plan configuration screen with plan identifiers on the left and a live front and back preview of the insurance ID card on the right', w: 2000, h: 1111, caption: 'Insurance ID Definition: configure on the left, the patient’s card updates live on the right.' },
        ],
      },
      {
        id: 'teams',
        label: 'Story 02',
        title: 'Provider Teams and Clone Configuration',
        blocks: [
          { t: 'pao',
            problem: 'Implementation teams configured module access for large groups of providers, and often re-selected the same 100+ providers for every configuration. It was slow, repetitive and easy to get wrong.',
            approach: 'Two small ideas with a big payoff. Provider Teams: save a group once and reuse it anywhere access is configured. Clone Configuration: duplicate an existing permission set and change only the assigned administrator instead of rebuilding it from scratch.',
            outcome: 'Hundreds of repetitive clicks became one selection. This was part of the onboarding and implementation revamp that cut up to 70% of feature-configuration time.',
          },
          { t: 'img', src: fh('foldhealth-key-work-2'), alt: 'Screens for creating a provider team and cloning a module access configuration', w: 2000, h: 1111 },
        ],
      },
      {
        id: 'ai',
        label: 'Story 03',
        title: 'AI-assisted clinical workflows',
        blocks: [
          { t: 'pao',
            problem: 'Value-based practices run care-management programs full of referrals, lab orders and patient outreach, each with its own configuration and decision points. Clinicians need the right information at the right step without more cognitive load.',
            approach: 'I followed the story of a patient enrolled in a program and the provider running it, mapping where decisions happen and where AI could genuinely remove friction. That led to features like an AI chart synopsis that cites the source of every statement, so clinicians can verify what they read.',
            outcome: 'Workflows that are easier for providers to use and for engineers to build. I also started handing Claude Code repository context, functional prototypes and structured docs alongside tickets, which cut ambiguity in development.',
          },
          { t: 'img', src: fh('foldhealth-key-work-3'), alt: 'Care program workflow screens with AI-generated patient synopsis and cited sources', w: 2000, h: 1111 },
        ],
      },
      {
        id: 'ops',
        label: 'Story 04',
        title: 'Operational workflows and analytics',
        blocks: [
          { t: 'p', text: 'As Fold grew, more of the platform had to bend to each organisation’s way of working. I designed configurable flows for milestones, resources, consent, queues, workflow cloning, team-based assignment, communication preferences and sub-workflows inside program steps. I also worked with Analytics UX on 5+ reports that let clients make decisions from their own data.' },
          { t: 'img', src: fh('foldhealth-key-work-4'), alt: 'Operational configuration screens and an analytics report', w: 2000, h: 1111 },
        ],
      },
      {
        id: 'learned',
        label: 'Reflection',
        title: 'What healthcare taught me',
        blocks: [
          { t: 'quote', text: 'In healthcare UX the best work is often a removed step, not a new screen.' },
          { t: 'p', text: 'Learning the domain properly (insurance, care programs, clinical intent) did more for the designs than any visual polish. And moving my prototypes into real code made reviews faster and handoffs clearer, because everyone was reacting to something that actually worked.' },
        ],
      },
    ],
  },

  goodreads: {
    meta: [
      ['Role', 'Solo · end-to-end'],
      ['Timeline', '2024'],
      ['Type', 'Self-directed redesign'],
      ['Tools', 'Figma, surveys, interviews'],
    ],
    tldr: [
      'Surveyed and interviewed readers. The two most common feelings while using Goodreads were “bored” and “frustrated”.',
      'Ran a heuristic teardown, then built a persona, empathy map and new information architecture.',
      'Designed a custom component library and rebuilt 14 screens, from onboarding to a Bookstagram integration.',
    ],
    sections: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'It works. It just doesn’t feel like anything.',
        blocks: [
          { t: 'p', text: 'Goodreads is where millions of readers track what they want to read, are reading and have read, and share it with friends. Reading challenges, lists and giveaways are meant to make reading social.' },
          { t: 'p', text: 'As a long-time user I kept hitting the same wall: the features were all there, but the experience around them felt flat. When other readers said the same thing, a personal gripe became a design project.' },
          { t: 'img', src: gr('goodreads-cover'), alt: 'Redesigned Goodreads home screen on an iPhone', w: 2397, h: 1270 },
          { t: 'h', text: 'What I owned' },
          { t: 'list', items: [
            'UX research: surveys, interviews and synthesis',
            'User flows and information architecture',
            'Persona and empathy mapping',
            'Wireframes from low to high fidelity',
            'UI design: design system, component library and final flows',
          ] },
        ],
      },
      {
        id: 'problem',
        label: 'Problem',
        title: 'Functionally trusted, emotionally forgettable',
        blocks: [
          { t: 'p', text: 'Looking at the app critically, the gaps clustered into five themes:' },
          { t: 'list', items: [
            'No welcoming onboarding. New users land straight in a dense interface.',
            'A flat aesthetic with little visual hierarchy or personality.',
            'Generic recommendations rather than personal ones.',
            'Friction in finding and connecting with other readers.',
            'A steep learning curve for a fairly simple core task.',
          ] },
          { t: 'quote', text: 'People finished their tasks, but described the experience as monotonous, and felt the interface undersold what the app can actually do.' },
        ],
      },
      {
        id: 'plan',
        label: 'Plan',
        title: 'A heuristic teardown, not a vibe check',
        blocks: [
          { t: 'p', text: 'Before designing anything, I evaluated the existing app against specific usability heuristics, so every later decision traced back to a named problem rather than “this feels dated”.' },
          { t: 'gallery', cols: 2, items: [
            { src: gr('goodreads-heuristic-1'), alt: 'Heuristic evaluation card 1', w: 2394, h: 1181 },
            { src: gr('goodreads-heuristic-2'), alt: 'Heuristic evaluation card 2', w: 2394, h: 1181 },
            { src: gr('goodreads-heuristic-3'), alt: 'Heuristic evaluation card 3', w: 2394, h: 1181 },
            { src: gr('goodreads-heuristic-4'), alt: 'Heuristic evaluation card 4', w: 2394, h: 1181 },
          ] },
          { t: 'img', src: gr('goodreads-timeline'), alt: 'Project timeline from research to final designs', w: 2394, h: 873, caption: 'The plan, from research to final screens.' },
        ],
      },
      {
        id: 'research',
        label: 'Research',
        title: 'Numbers for the what, interviews for the why',
        blocks: [
          { t: 'cols', items: [
            { label: 'Survey · quantitative', text: 'Who uses the app and how satisfied they are: journey satisfaction, ease of use, ramp-up time, engagement. Most respondents were 20–25. Task-efficiency ratings sat mid-scale and satisfaction skewed lower than expected.' },
            { label: 'Interviews · qualitative', text: 'One-on-ones about favourite genres and books to understand who readers are, then direct questions about colour, layout and missing features. The recurring theme: it works, but it doesn’t reflect the people using it.' },
          ] },
          { t: 'quote', text: 'Asked how they usually feel using the app, the two most common answers were “bored” and “frustrated”.' },
          { t: 'img', src: gr('goodreads-research-feedback'), alt: 'Survey responses on what could be better about the app', w: 2394, h: 1120 },
          { t: 'img', src: gr('goodreads-research-screens'), alt: 'Screenshots collected during research', w: 2394, h: 2273 },
        ],
      },
      {
        id: 'synthesis',
        label: 'Synthesis',
        title: 'Meet Kashish',
        blocks: [
          { t: 'p', text: 'Research came together into one persona, Kashish Bhatia, a 21-year-old student and frequent reader, plus an empathy map and a new information architecture built around how she actually reads, shares and discovers books.' },
          { t: 'img', src: gr('goodreads-persona'), alt: 'Persona: Kashish Bhatia, 21, student and frequent reader, with goals, frustrations, personality and influences', w: 2394, h: 1507 },
          { t: 'img', src: gr('goodreads-empathy-map'), alt: 'Empathy map: seeing, hearing, doing and saying, thinking and feeling, gains and pains', w: 2394, h: 1576 },
          { t: 'img', src: gr('goodreads-ia'), alt: 'Information architecture of the redesigned app', w: 2394, h: 1507, caption: 'The new information architecture.' },
        ],
      },
      {
        id: 'system',
        label: 'System',
        title: 'One system, fourteen screens',
        blocks: [
          { t: 'p', text: 'Instead of styling screens one by one, I built a component library: one button system, one card system (book, update, shelf), one input system with language-accessibility states, and one navigation system, all on shared spacing and radius tokens. That’s why very different screens still feel like one product.' },
          { t: 'cols', items: [
            { label: 'Typography', text: 'A step away from the current style to feel more engaging, while keeping the artistic, minimal elegance readers associate with the brand.' },
            { label: 'Colour', text: 'Kept brown and beige as the brand primaries, then added hues that harmonise with them for states and accents.' },
            { label: 'Icons', text: 'Lucide, chosen because its stroke and geometry sat naturally with the rest of the system.' },
          ] },
          { t: 'img', src: gr('goodreads-system-typography'), alt: 'Typography specimens', w: 2394, h: 997 },
          { t: 'img', src: gr('goodreads-system-color'), alt: 'Colour palette: neutral, primary, secondary, status and accent', w: 2394, h: 2153 },
          { t: 'img', src: gr('goodreads-system-components'), alt: 'Component library: buttons, cards, inputs and navigation', w: 2394, h: 1411 },
          { t: 'img', src: gr('goodreads-iterations'), alt: 'Early low-fidelity iterations', w: 2394, h: 1873, caption: 'Early iterations before the system settled.' },
        ],
      },
      {
        id: 'screens',
        label: 'Final screens',
        title: 'The rebuilt app',
        blocks: [
          { t: 'gallery', cols: 1, items: [
            { src: gr('goodreads-screen-onboarding'), title: 'Onboarding', desc: 'Illustrated screens introduce the cover scanner, discovery and social reading before the user sees a single form.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-login-signup'), title: 'Language, login & sign-up', desc: 'A language step before sign-up, then a clean single-column flow. The original app didn’t address language at all.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-dashboard'), title: 'Dashboard', desc: 'Live reading-challenge progress, a genre slider and friends’ updates up front instead of buried in a sidebar.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-discover'), title: 'Discover', desc: 'Browse by genre, aesthetic and friends’ picks, with editorial content supporting rather than leading.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-about-book'), title: 'About a book', desc: 'Description first, then ratings and reviews, with read-along, preview and buy actions on the same page.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-preview-book'), title: 'Preview', desc: 'Read the first 10 pages from the book page to judge tone and style before committing.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-shelves'), title: 'Shelves', desc: 'A page per shelf (Currently Reading, Read, To Be Read) with recommended books addable straight from the shelf.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-reading-challenge'), title: 'Reading challenge', desc: 'A visual tracker and running list of the year’s books, so the challenge feels like a shared achievement, not a buried stat.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-profile'), title: 'Profile', desc: 'Custom shelves, top genres and update history on the same card system as the rest of the app.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-friends-groups'), title: 'Friends & groups', desc: 'Add friends from contacts, Instagram or an invite link, the easiest part of a social app made easy again.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-messaging'), title: 'Messaging', desc: 'Picture sharing, chat search and custom backgrounds turn book-talk DMs into a real social feature.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-add-updates'), title: 'Add updates', desc: 'Post progress with images and captions in seconds, without digging through menus.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-bookstagram'), title: 'Bookstagram', desc: 'Share posts and reels to Instagram and pull your own back in, closing a loop readers were already doing by hand.', w: 2394, h: 1035 },
            { src: gr('goodreads-screen-save-annotations'), title: 'Save annotations', desc: 'Keep highlights and notes with the book they came from, so favourite passages don’t get lost in a screenshot folder.', w: 2394, h: 1986 },
          ] },
        ],
      },
      {
        id: 'learned',
        label: 'Reflection',
        title: 'What I’d do differently',
        blocks: [
          { t: 'p', text: 'My research sample was small, too small to speak for millions of readers, so I treated it as direction rather than proof. And backend considerations (data sources, feasibility) came in late. Next time I’d bring them in during IA, not after the screens.' },
        ],
      },
    ],
  },

  balnce: {
    meta: [
      ['Role', 'Feature planning, IA, product design, part frontend'],
      ['Timeline', '24 hours · April 2024'],
      ['Event', 'North India’s largest hackathon'],
      ['Result', 'MLH Track Award nominee'],
    ],
    tldr: [
      'Concept, design and a working build in 24 hours, presented through two rounds of judging.',
      'Screen-time goals, focus sessions and coins you can redeem for real partner offers.',
      'Nominated for an MLH Track Award.',
    ],
    sections: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'Reward the scroll you didn’t do',
        blocks: [
          { t: 'p', text: 'In April 2024 our team had 24 hours at North India’s largest hackathon to concept, design, build and pitch a working product. We picked doomscrolling.' },
          { t: 'p', text: 'Balnce rewards people for using their phones less. Instead of blocking apps and guilt-tripping, it makes mindful use rewarding: focus sessions and personal goals earn coins that turn into real offers.' },
          { t: 'img', src: bl('balnce-cover'), alt: 'Balnce splash screen on an iPhone', w: 2397, h: 1411 },
          { t: 'h', text: 'My role' },
          { t: 'p', text: 'As a senior member of the team I owned feature planning, information architecture and product design, and built part of the frontend. My focus was turning the idea into a coherent experience fast enough for the team to execute.' },
        ],
      },
      {
        id: 'plan',
        label: 'Plan',
        title: 'Problem → Process → Product → Impact',
        blocks: [
          { t: 'cols', items: [
            { label: 'Problem', text: 'Mindless screen time crowds out hobbies, focus and wellbeing. Could the phone itself encourage healthier habits by rewarding them instead of restricting them?' },
            { label: 'Process', text: 'Journey and IA on paper first, then straight into interactive designs. Every feature had to pass one test: would this genuinely help someone put their phone down?' },
            { label: 'Product', text: 'Goals, focus sessions, usage analytics and a coin-based rewards system with redeemable partner offers.' },
            { label: 'Impact', text: 'A working product in 24 hours, presented through two judging rounds and nominated for an MLH Track Award.' },
          ] },
        ],
      },
      {
        id: 'ia',
        label: 'IA',
        title: 'It started on a notebook page',
        blocks: [
          { t: 'p', text: 'Mid-hackathon, ideas moved faster than design tools, so the whole information architecture was mapped by hand. I kept it because it shows the thinking, not just the output.' },
          { t: 'img', src: bl('balnce-ia'), alt: 'Hand-drawn information architecture of the Balnce app on notebook paper', w: 1658, h: 1112 },
        ],
      },
      {
        id: 'system',
        label: 'System',
        title: 'Design decisions at hackathon speed',
        blocks: [
          { t: 'cols', items: [
            { label: 'Type', text: 'Merriweather Sans for a distinctive wordmark; Outfit for the interface, for readability on small screens. Sizes followed mobile accessibility guidance from the start.' },
            { label: 'Components', text: 'Solar icons and a component-first build, so design and code could move in parallel without drifting apart.' },
          ] },
          { t: 'img', src: bl('balnce-logo'), alt: 'Balnce wordmark on dark and light backgrounds', w: 2000, h: 365 },
        ],
      },
      {
        id: 'product',
        label: 'Product',
        title: 'The app, screen by screen',
        blocks: [
          { t: 'gallery', cols: 2, items: [
            { src: bl('balnce-auth'), title: 'Sign up & log in', desc: 'A short auth flow to get people in quickly.', w: 2000, h: 977 },
            { src: bl('balnce-configurations'), title: 'Set your goal', desc: 'Pick a daily screen-time goal and the apps to limit in focus sessions.', w: 2000, h: 977 },
            { src: bl('balnce-permissions'), title: 'Permissions', desc: 'Usage access, requested in context, powers tracking without manual logging.', w: 2000, h: 977 },
            { src: bl('balnce-home'), title: 'Home', desc: 'Progress, points, streaks and suggestions, with one tap to start a focus session.', w: 2000, h: 977 },
            { src: bl('balnce-coins'), title: 'Coins', desc: 'Finish a session, earn coins. Small celebration, real momentum.', w: 2000, h: 977 },
            { src: bl('balnce-rewards'), title: 'Rewards', desc: 'Spend coins on partner offers and discounts.', w: 2000, h: 977 },
            { src: bl('balnce-offers'), title: 'Offers', desc: 'Deals matched to your engagement and eligibility.', w: 2000, h: 977 },
            { src: bl('balnce-analytics'), title: 'Analytics', desc: 'Weekly trends and app-by-app usage to spot patterns.', w: 2000, h: 977 },
            { src: bl('balnce-profile'), title: 'Profile', desc: 'Goals, notifications and app restrictions in one place.', w: 2000, h: 977 },
            { src: bl('balnce-widget'), title: 'Home-screen widget', desc: 'Today’s progress without opening the app.', w: 2394, h: 1170 },
          ] },
        ],
      },
      {
        id: 'learned',
        label: 'Reflection',
        title: 'A snapshot, kept on purpose',
        blocks: [
          { t: 'p', text: 'Balnce was built when AI was only an ideation tool for me, not part of how I made things. There’s plenty I’d refine today, but I’ve kept it as it was: a record of rapid product thinking under pressure, and a marker of how much my workflow has changed since.' },
        ],
      },
    ],
  },
}
