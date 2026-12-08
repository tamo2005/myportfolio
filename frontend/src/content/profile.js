/**
 * content/profile.js
 *
 * Who Tamagno is: the hero title card, the recruiter briefing, the ticker
 * bands, the "Origin story" comic page and the frames of the opening titles.
 */

export const hero = {
  tagline: "Earth's mightiest B.Tech student.",
  summary: 'I build web apps, mobile apps and AI tools, from the screen to the database.',
  detail:
    'Final-year computer science student from Barrackpore, currently an SDE intern at EBS Global in Kolkata.',
  status: 'SDE intern at EBS Global. Open to full-time roles from 2027.',
  scrollHint: 'Scroll down. And yes, there’s a post-credits scene.',
};

/**
 * "The briefing": the 30-second version for recruiters. Each fact is one
 * line; keep them short enough to scan.
 */
export const briefing = {
  title: 'The briefing',
  subtitle: 'The short version, for anyone hiring. Nick Fury never reads past page one either.',
  stamp: 'Cleared for recruiters',
  facts: [
    { label: 'Looking for', value: 'Full-time software engineering roles from 2027, and internships until then.' },
    { label: 'Right now', value: 'SDE intern at EBS Global, Kolkata, since October 2026.' },
    { label: 'Education', value: 'B.Tech in CSE (AI & ML), RCCIIT, 2023 to 2027. CGPA 7.75.' },
    { label: 'Experience', value: 'Three internships: JAWD Lifestyles, IIT Ropar (NPTEL) and EBS Global.' },
    { label: 'Builds with', value: 'TypeScript, React, Next.js, React Native, Node.js, Express, FastAPI, PostgreSQL, MongoDB.' },
    { label: 'Problem solving', value: 'Data structures and algorithms in Java.' },
    { label: 'Works with AI', value: 'Claude Code every day. LLM APIs, LangChain and LangGraph inside real products.' },
    { label: 'Based in', value: 'Barrackpore, near Kolkata, India.' },
  ],
};

/** The two crossing bands under the hero. */
export const ticker = {
  highlights: [
    'SDE intern at EBS Global',
    'Summer research intern, IIT Ropar',
    'Six NPTEL Elite certificates',
    'Hack<N>Pitch first runner-up',
    'Hult Prize deputy campus director',
    'NPTEL Discipline Star',
    'Excelsior!',
  ],
  stack: [
    'TypeScript',
    'React',
    'Next.js',
    'React Native',
    'Node.js',
    'Express',
    'FastAPI',
    'Java',
    'Python',
    'PostgreSQL',
    'MongoDB',
    'LangGraph',
    'Claude Code',
    'Docker',
  ],
};

/** The "Origin story" comic page. Each key is one panel. */
export const origin = {
  title: 'Origin story',
  subtitle: 'Every hero has one. Mine has fewer explosions and a lot more exams.',

  photo: {
    src: '/img/tamagno.webp',
    cutout: '/img/tamagno-cutout.webp',
    alt: 'Tamagno Roy in a white shirt, arms crossed, smiling',
    caption: 'Barrackpore, Earth-616.',
    bubble: 'Hi, I’m Tamagno. Got something that needs building?',
  },

  file: {
    title: 'Hero file',
    rows: [
      { label: 'Real name', value: 'Tamagno Roy' },
      { label: 'Base', value: 'Barrackpore, West Bengal, a short ride from Kolkata' },
      {
        label: 'School',
        value:
          'Douglas Memorial Higher Secondary School, Barrackpore. Fifteen years at the same school, all the way to Class 12.',
      },
      { label: 'Board results', value: '94.3% in Class 10 (ICSE). 87% in Class 12 (ISC, PCMB).' },
      {
        label: 'College',
        value: 'B.Tech in Computer Science & Engineering (AI & ML), RCC Institute of Information Technology, 2023 to 2027',
      },
      { label: 'CGPA', value: '7.75' },
      { label: 'Day job', value: 'SDE intern, EBS Global' },
    ],
  },

  powers: {
    title: 'Powers',
    text: 'I can take an idea from a sketch to something people actually use: a web app, a mobile app or an API, with AI wherever it genuinely helps.',
    sfx: 'Ship it!',
  },

  weakness: {
    title: 'Weakness',
    text: 'I can’t leave a bug alone. Not even at 3 a.m.',
    sfx: 'Bzzt!',
  },

  mission: {
    title: 'Current mission',
    text: 'Graduate in 2027 and join a team that ships real products. Until then, I’m learning on the job at EBS Global.',
    quote: 'Whatever it takes.',
  },

  /** A joke "power grid", scored 1 to 7 like the old Marvel handbooks. */
  powerGrid: {
    title: 'Power grid',
    note: 'Official. Totally scientific.',
    max: 7,
    stats: [
      { label: 'Debugging stamina', value: 7 },
      { label: 'Shipping on deadline', value: 6 },
      { label: 'DSA in Java', value: 6 },
      { label: 'MCU trivia', value: 7 },
      { label: 'Sleep schedule', value: 1 },
    ],
  },
};

/**
 * Frames that flash past in the opening titles, like the film reel in a
 * studio logo. Words become comic panels; images become film frames.
 */
export const introReel = [
  { word: 'Barrackpore', tone: 'paper' },
  { image: '/img/tamagno.webp', tone: 'ink' },
  { word: 'Java', tone: 'red' },
  { image: '/img/certs/nptel-java-thumb.webp', tone: 'paper' },
  { word: 'IIT Ropar', tone: 'ink' },
  { word: 'React', tone: 'paper' },
  { image: '/img/certs/nptel-discipline-star-thumb.webp', tone: 'red' },
  { word: 'EBS Global', tone: 'ink' },
  { word: 'TypeScript', tone: 'red' },
  { image: '/img/certs/nptel-ai-thumb.webp', tone: 'paper' },
  { word: 'Next.js', tone: 'ink' },
  { word: 'Hackathons', tone: 'paper' },
  { word: 'LangGraph', tone: 'red' },
  { image: '/img/tamagno.webp', tone: 'paper' },
  { word: 'PostgreSQL', tone: 'ink' },
  { word: 'Hult Prize', tone: 'red' },
  { word: 'Claude', tone: 'paper' },
  { image: '/img/certs/nptel-joy-of-computing-thumb.webp', tone: 'ink' },
  { word: 'React Native', tone: 'red' },
  { word: 'Debugging', tone: 'paper' },
  { word: '3 a.m.', tone: 'ink' },
  { word: 'Ship it', tone: 'red' },
];

/** Images shown inside the letters of the title card, like a film reel. */
export const introLetterReel = [
  '/img/tamagno.webp',
  '/img/certs/nptel-java-thumb.webp',
  '/img/certs/nptel-discipline-star-thumb.webp',
  '/img/certs/nptel-ai-thumb.webp',
  '/img/certs/intel-generative-ai-thumb.webp',
  '/img/certs/nptel-iot-thumb.webp',
];
