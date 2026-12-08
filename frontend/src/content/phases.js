/**
 * content/phases.js
 *
 * Education and experience as a timeline, oldest first, the way the MCU
 * splits its story into phases. The last entry is the one still to come.
 */

export const phases = [
  {
    id: 'school',
    when: 'Until 2023',
    title: 'Douglas Memorial Higher Secondary School',
    org: 'Barrackpore. Fifteen years, one school.',
    points: [
      '94.3% in Class 10 (ICSE).',
      '87% in Class 12 (ISC), with Physics, Chemistry, Maths and Biology.',
    ],
    aside: 'Fifteen years in the same building. Even Cap only spent seventy in the ice.',
  },
  {
    id: 'college',
    when: '2023',
    title: 'RCC Institute of Information Technology',
    org: 'B.Tech, Computer Science & Engineering (AI & ML), Kolkata',
    points: ['Started the degree in 2023, graduating in 2027. CGPA 7.75.'],
    aside: 'Every hero starts somewhere. Mine started with an admission form.',
  },
  {
    id: 'jawd',
    when: 'Apr to Jul 2024',
    title: 'Intern, JAWD Lifestyles',
    org: 'Kolkata',
    points: [
      'Built an internal bulk-email system with Next.js, Firebase and Node.js.',
      'Streamed live sending logs to the dashboard with Server-Sent Events.',
      'Led the integration work, which made the team’s workflow about 15% more efficient.',
      'Wrote the documentation and reusable components so the team could keep building after I left.',
    ],
    aside: 'First real users. First real bugs. First time I learned that production is a different planet.',
  },
  {
    id: 'nptel',
    when: '2024 to 2025',
    title: 'Seven NPTEL courses',
    org: 'IIT Madras, IIT Kanpur, IIT Kharagpur and IISc Bangalore',
    points: [
      'Six with an Elite grade, two of those with Silver.',
      'Named an NPTEL Discipline Star in Computer Science & Engineering for July to December 2025.',
    ],
    aside: 'Cap had the super-soldier serum. I had weekly NPTEL assignments.',
  },
  {
    id: 'hult',
    when: '2025 to 2026',
    title: 'Hult Prize, RCCIIT',
    org: 'Student leadership',
    points: ['Led web development for the campus chapter.', 'Deputy campus director for the 2025–26 season.'],
    aside: 'Assembling a team is harder than Nick Fury makes it look.',
  },
  {
    id: 'ropar',
    when: 'Jul to Sep 2026',
    title: 'Summer Research Intern, IIT Ropar',
    org: 'NPTEL Summer Internship Programme 2026. Eight weeks, selected from applicants across India. Mentored by Prof. Sudarshan Iyengar.',
    points: [
      'Worked on ViBe and AjraSakha, two full-stack web applications built at IIT Ropar on the MERN stack.',
      'Built features across the front end, the back-end APIs and the database.',
      'Learned how a research lab builds software as one team, with modern development practices.',
    ],
    aside: '“I’m here to talk to you about the Avengers Initiative.” IIT Ropar, basically.',
  },
  {
    id: 'ebs',
    when: 'Oct 2026 to now',
    title: 'SDE Intern, EBS Global',
    org: 'The IT wing of Extechsav Business Services & Consulting, Kolkata',
    points: [
      'Building a full-stack HR management system with TypeScript, Next.js, Supabase and PostgreSQL.',
      'Working on authentication, role-based access, API integrations and database design.',
      'Contributing to client work: a sports-league platform with three mobile apps and a live auction site, plus HR and supply-chain dashboards.',
    ],
    aside: 'The first job where the users are paying clients. No pressure.',
  },
  {
    id: 'next',
    when: '2027',
    title: 'Coming soon',
    org: 'Graduation, and a new team',
    points: ['Looking for a full-time software engineering role. It could be on your team.'],
    upcoming: true,
  },
];

/** Spelled-out phase numbers, the way the MCU names them. */
export const phaseNames = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
