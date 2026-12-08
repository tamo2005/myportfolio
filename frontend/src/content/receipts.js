/**
 * content/receipts.js
 *
 * Awards (shown as movie end credits) and certificates (with images).
 *
 * Certificate images live in public/img/certs as WebP files:
 *   <id>.webp        full size, shown when a certificate is opened
 *   <id>-thumb.webp  small, shown in the grid
 * To add one, export two WebP files with those names and add an entry below.
 */

export const awards = [
  { role: 'First runner-up', org: 'Hack<N>Pitch, Agentic AI track, Jadavpur University' },
  { role: 'Deputy campus director', org: 'Hult Prize, RCCIIT, 2025–26' },
  { role: 'Web development lead', org: 'Hult Prize, RCCIIT' },
  { role: 'NPTEL Discipline Star', org: 'Computer Science & Engineering, Jul to Dec 2025' },
  { role: 'Summer research intern', org: 'IIT Ropar, selected nationwide, 2026' },
  { role: 'Six Elite certificates', org: 'NPTEL, two of them with Silver' },
];

const nptelVerify = 'https://nptel.ac.in/noc/E_Certificate/';

export const certificates = [
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL, IIT Kharagpur',
    group: 'NPTEL',
    date: 'Jul to Oct 2025',
    grade: 'Elite + Silver',
    score: 80,
    pdf: '/assets/Programming In Java (1).pdf',
  },
  {
    id: 'nptel-ai',
    title: 'Artificial Intelligence: Concepts and Techniques',
    issuer: 'NPTEL, IISc Bangalore',
    group: 'NPTEL',
    date: 'Jul to Oct 2025',
    grade: 'Elite',
    score: 72,
    pdf: '/assets/Artificial Intelligence_ Concepts and Techniques (1).pdf',
  },
  {
    id: 'nptel-discipline-star',
    title: 'NPTEL Discipline Star',
    issuer: 'NPTEL, IIT Madras',
    group: 'NPTEL',
    date: 'Jul to Dec 2025',
    grade: 'Discipline Star',
    portrait: true,
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL, IIT Kharagpur',
    group: 'NPTEL',
    date: 'Jan to Apr 2025',
    grade: 'Elite',
    score: 72,
    pdf: '/assets/Introduction To Internet Of Things.pdf',
    verify: 'https://internalapp.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS44S44950216804365773',
  },
  {
    id: 'nptel-daa',
    title: 'Design and Analysis of Algorithms',
    issuer: 'NPTEL, IIT Madras',
    group: 'NPTEL',
    date: 'Jan to Mar 2025',
    grade: 'Completed',
    score: 53,
    pdf: '/assets/Design and analysis of algorithms.pdf',
    verify: 'https://internalapp.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS23S35010076901335591',
  },
  {
    id: 'nptel-joy-of-computing',
    title: 'The Joy of Computing using Python',
    issuer: 'NPTEL, IIT Madras',
    group: 'NPTEL',
    date: 'Jul to Oct 2024',
    grade: 'Elite + Silver',
    score: 83,
    pdf: '/assets/The Joy of Computing using Python.pdf',
    verify: `${nptelVerify}NPTEL24CS113S85230103104184540`,
  },
  {
    id: 'nptel-python-dsa',
    title: 'Programming, Data Structures and Algorithms using Python',
    issuer: 'NPTEL, IIT Madras',
    group: 'NPTEL',
    date: 'Jul to Sep 2024',
    grade: 'Elite',
    score: 63,
    pdf: '/assets/Programming, Data Structures and Algorithms using Python.pdf',
    verify: `${nptelVerify}NPTEL24CS78S43920060602714322`,
  },
  {
    id: 'nptel-c',
    title: 'Introduction to Programming in C',
    issuer: 'NPTEL, IIT Kanpur',
    group: 'NPTEL',
    date: 'Jan to Mar 2024',
    grade: 'Elite',
    score: 72,
    pdf: '/assets/Introduction to programming in C.pdf',
    verify: `${nptelVerify}NPTEL24CS02S46020050730126767`,
  },
  {
    id: 'intel-generative-ai',
    title: 'Introduction to Generative AI',
    issuer: 'Intel AI Global Impact Festival',
    group: 'Intel',
    date: '2024',
    grade: 'Completed',
  },
  {
    id: 'intel-responsible-ai',
    title: 'Introduction to Responsible AI Skills',
    issuer: 'Intel AI Global Impact Festival',
    group: 'Intel',
    date: '2024',
    grade: 'Completed',
  },
  {
    id: 'intel-space-ai',
    title: 'Introduction to AI for Space',
    issuer: 'Intel AI Global Impact Festival',
    group: 'Intel',
    date: '2024',
    grade: 'Completed',
  },
  {
    id: 'intel-sport-ai',
    title: 'Introduction to AI for Sports',
    issuer: 'Intel AI Global Impact Festival',
    group: 'Intel',
    date: '2024',
    grade: 'Completed',
  },
  {
    id: 'intel-micro-learning',
    title: 'Introduction to Entrepreneurship with AI',
    issuer: 'Intel AI Global Impact Festival',
    group: 'Intel',
    date: '2024',
    grade: 'Completed',
  },
];

/** Image paths for a certificate, derived from its id. */
export const certImage = (id) => ({
  thumb: `/img/certs/${id}-thumb.webp`,
  full: `/img/certs/${id}.webp`,
});
