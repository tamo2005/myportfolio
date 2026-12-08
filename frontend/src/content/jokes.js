/**
 * content/jokes.js
 *
 * The small lines that pop up around the site: secret words, the snap, the
 * back-to-top shield, the hidden-tab title and the post-credits scene.
 * Quoted lines are from the Marvel films and belong to Marvel Studios;
 * they're used here as a fan tribute.
 */

/**
 * Type one of these words anywhere on the page (or tap it in the footer).
 * `effect` picks the visual that plays with the line (see EasterEggs.jsx).
 */
export const secretWords = {
  hulk: {
    text: 'That’s my secret, Cap. I’m always angry.',
    by: 'Bruce Banner, The Avengers',
    effect: 'smash',
  },
  thor: {
    text: 'Bring me Thanos!',
    by: 'Thor, Infinity War',
    effect: 'lightning',
  },
  stark: {
    text: 'I am Iron Man.',
    by: 'Tony Stark, Iron Man',
    effect: 'iron',
  },
  spidey: {
    text: 'Your friendly neighbourhood Spider-Man.',
    by: 'Peter Parker',
    effect: 'web',
  },
  cap: {
    text: 'I can do this all day.',
    by: 'Steve Rogers',
    effect: 'shield',
  },
  groot: {
    text: 'I am Groot.',
    by: 'Groot',
    note: 'Translation: thanks for stopping by.',
  },
  loki: {
    text: 'I am burdened with glorious purpose.',
    by: 'Loki, The Avengers',
  },
  strange: {
    text: 'Dormammu, I’ve come to bargain.',
    by: 'Doctor Strange',
    effect: 'portal',
  },
  jarvis: {
    // {time} is replaced with how long the visitor has been on the page.
    text: 'You’ve been here {time}, sir. Shall I set up a call with Mr. Roy?',
    by: 'J.A.R.V.I.S.',
    action: 'Book a call',
  },
  thanos: {
    text: 'I am inevitable.',
    by: 'Thanos, Endgame',
    effect: 'snap',
  },
};

/** The snap plays out like the end of Endgame: Thanos snaps, Tony snaps back. */
export const snapLines = {
  start: { text: 'I am inevitable.', by: 'Thanos' },
  fading: { text: 'Mr. Stark… I don’t feel so good.', by: 'Peter Parker' },
  restore: { text: 'And I… am… Iron Man.', by: 'Tony Stark' },
  after: { text: 'Every skill is back. Snap responsibly.', by: 'F.R.I.D.A.Y.' },
};

export const backToTopLine = { text: 'I can do this all day.', by: 'Steve Rogers' };

/** Shown as the browser tab title while the visitor is on another tab. */
export const awayTitle = 'Mr. Stark, I don’t feel so good…';

/** Lines the Spider-Man cameo says when you poke him. */
export const spideyLines = [
  'Your friendly neighbourhood developer.',
  'Hey, everyone. I’m just… hanging around.',
  'If you’re nothing without the code, you shouldn’t have it.',
  'Mr. Roy wants you to check out the projects. Sir.',
];

/** The post-credits scene, played line by line. */
export const postCredits = {
  label: 'Post-credits scene',
  setting: 'A shawarma place, two blocks from here.',
  lines: ['[The team eats in silence.]', 'Tamagno: So… are you hiring?'],
  endCard: 'Tamagno Roy will return',
  kicker: 'Probably in your inbox.',
};
