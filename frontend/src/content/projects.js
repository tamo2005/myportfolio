/**
 * content/projects.js
 *
 * "Mission files": personal projects, then "Field missions": team work from
 * internships, shown without links because the code belongs to the clients.
 *
 * status: 'Live' (has a public site), 'Complete' or 'In progress'
 * tone:   panel colour, one of 'paper', 'red', 'ink' or 'yellow'
 * links:  repo and live are optional; leave one out to hide its button
 */

export const projects = [
  {
    id: 'eduagents',
    title: 'EduAgents',
    tone: 'red',
    status: 'Complete',
    tagline: 'J.A.R.V.I.S. as a tutor. Minus the sarcasm.',
    summary:
      'A learning platform that builds a personal course for every student: lessons, quizzes, assignments and a voice tutor you can actually talk to.',
    details: [
      'Generates a curriculum, quizzes and study material for each learner, using Google Gemini and agent workflows.',
      'Voice tutoring with speech-to-text, and replies that respond to how the student sounds, using the Hume AI voice SDK.',
      'Streams answers as they’re written, and keeps sessions and progress in Supabase (PostgreSQL).',
      'Quizzes get harder or easier depending on how the student is doing, with feedback straight away.',
    ],
    role: 'Front end and AI integration',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Vercel AI SDK', 'LangChain', 'Gemini', 'Hume AI'],
    links: {},
  },
  {
    id: 'website-generator',
    title: 'AI Website Generator',
    tone: 'ink',
    status: 'In progress',
    tagline: 'One sentence in. One website out. Zero Ultrons.',
    summary:
      'Describe a website in plain English and get a complete, responsive site back, with a preview that builds while you watch.',
    details: [
      'Ten steps run in order: read the prompt, plan the site, pick a theme, build the components, assemble the page, check it, fix what broke and score the result.',
      'Streams every step to a live preview with Server-Sent Events.',
      'Works with several AI providers, including OpenRouter, Gemini and Ollama.',
      'Sign-in uses JWTs stored in HttpOnly cookies.',
    ],
    role: 'Full stack and AI pipeline',
    tech: ['Next.js', 'FastAPI', 'Python', 'PostgreSQL', 'Redis', 'Celery', 'OpenRouter'],
    links: { repo: 'https://github.com/tamo2005/Website-generator' },
  },
  {
    id: 'gradify',
    title: 'Gradify.AI',
    tone: 'paper',
    status: 'Complete',
    tagline: 'Reads handwriting. Even the kind that looks like Groot wrote it.',
    summary:
      'Marks handwritten answer sheets. It reads the handwriting, writes a model answer from the study material, and scores each answer by how closely the meaning matches.',
    details: [
      'OCR pulls the text out of scanned answer sheets.',
      'A language model writes model answers from the uploaded study material.',
      'Marks are based on meaning, not keywords, and on each question’s weightage.',
      'Marks a whole class in one go, so teachers get their evenings back.',
    ],
    role: 'Back end and AI integration',
    tech: ['Python', 'OCR', 'LLMs', 'REST APIs', 'Postman'],
    links: { repo: 'https://github.com/tamo2005/Gradify.ai' },
  },
  {
    id: 'eleague',
    title: 'eLeague',
    tone: 'yellow',
    status: 'Live',
    tagline: 'Fury had the helicarrier. League admins get this.',
    summary:
      'A matchday dashboard for running an eFootball league: fixtures, results, standings and teams, all in one place.',
    details: [
      'Generates a round-robin fixture list and tracks every match from scheduled to confirmed.',
      'Results go in as pending and only count once they’re confirmed, so the table stays honest.',
      'Standings, goal difference, form and a top-scorer list update on their own.',
      'Saves to the browser, so a demo league survives a refresh without a server.',
    ],
    role: 'Solo build',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    links: {
      repo: 'https://github.com/tamo2005/efootball-leagues',
      live: 'https://efootball-leagues-one.vercel.app',
    },
  },
  {
    id: 'jawd-mailer',
    title: 'JAWD bulk mailer',
    tone: 'paper',
    status: 'Complete',
    tagline: 'Nick Fury used a pager. This uses Server-Sent Events.',
    summary:
      'An internal bulk-email system for JAWD Lifestyles, built during my internship, with sending logs streamed live to the dashboard.',
    details: [
      'Sends bulk email campaigns for the internal team.',
      'Streams sending logs to the dashboard as they happen, with Server-Sent Events.',
      'Made the team’s workflow about 15% more efficient.',
      'Handed over with reusable components and written documentation.',
    ],
    role: 'Intern, full stack',
    tech: ['Next.js', 'TypeScript', 'Firebase', 'Node.js', 'Express', 'Tailwind CSS'],
    links: { repo: 'https://github.com/tamo2005/Jawd-email-campaign' },
  },
  {
    id: 'heart-disease',
    title: 'Heart Disease Detection',
    tone: 'paper',
    status: 'Complete',
    tagline: 'Proof that Tamagno Roy has a heart.',
    summary:
      'Predicts the risk of heart disease from clinical data, by combining several machine-learning models into one.',
    details: [
      'Cleans and explores a clinical dataset.',
      'Combines several models (an ensemble) for the final prediction.',
      'Returns a risk score for each patient record.',
      'Charts show which factors matter most.',
    ],
    role: 'Data science and back end',
    tech: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Matplotlib', 'Flask'],
    links: { repo: 'https://github.com/tamo2005/heart-diesease-detection' },
  },
  {
    id: 'deadline-death',
    title: 'Deadline Death Predictor',
    tone: 'ink',
    status: 'Live',
    tagline: 'Strange saw 14,000,605 futures. This one only checks your deadlines.',
    summary:
      'Add your tasks and deadlines, answer a few honest questions about your habits, and it tells you which deadlines are about to die.',
    details: [
      'Asks when you usually start, how often you get distracted and how much caffeine is involved.',
      'Predicts the risk for each task and charts the results.',
      'Gives a verdict, from “Caution! Prioritize wisely.” to “Even time travel wouldn’t save you.”',
    ],
    role: 'Solo build',
    tech: ['React', 'JavaScript', 'Chart.js'],
    links: {
      repo: 'https://github.com/tamo2005/DEADLINE-DEATH-PREDICTOR',
      live: 'https://deadline-death-predictor.vercel.app/',
    },
  },
  {
    id: 'habit',
    title: 'Habit.',
    tone: 'paper',
    status: 'Live',
    tagline: '“I can do this all day.” That’s the whole idea of a streak.',
    summary:
      'A habit tracker that keeps your data on your own device, with streaks and a dashboard that shows how you’re doing.',
    details: [
      'Your data stays in your browser. No account needed.',
      'Tracks a daily streak for each habit.',
      'A dashboard shows your progress at a glance.',
    ],
    role: 'Solo build',
    tech: ['TypeScript'],
    links: {
      repo: 'https://github.com/tamo2005/habit-traccker',
      live: 'https://habit-traccker-gamma.vercel.app',
    },
  },
];

/**
 * Team work from internships. Client names and links are left out on
 * purpose: the code and the client relationships belong to the employer.
 */
export const fieldMissions = {
  title: 'Field missions',
  subtitle:
    'Team projects from my internships. The code belongs to the clients, so there are no links here, just what the work was and what I did.',
  groups: [
    {
      org: 'EBS Global',
      role: 'SDE intern',
      when: 'Oct 2026 to now',
      items: [
        {
          title: 'Sports league platform',
          tone: 'red',
          summary:
            'Runs a sports league end to end: teams, tournaments, fixtures, live cricket scoring and a live player auction.',
          points: [
            'A TypeScript and Node.js API on PostgreSQL and Redis, with constraint-based fixture scheduling and ball-by-ball cricket scoring, Duckworth–Lewis–Stern included.',
            'Three mobile apps in React Native and Expo: one for organisers, one for match officials and one for players.',
            'A Next.js website for running the player auction live.',
            'Sign-in with passwords, one-time codes or Google, and role-based permissions for every user type.',
          ],
          tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'WebSockets', 'React Native', 'Expo', 'Next.js', 'Docker'],
        },
        {
          title: 'HR management systems',
          tone: 'ink',
          summary:
            'Full-stack HRMS products for EBS Global and for a staffing client, plus an HR dashboard: employee records, roles and day-to-day HR work in one place.',
          points: [
            'Business modules, database schemas and back-end logic for employee management.',
            'Authentication and role-based access, so each person sees only what they should.',
            'API integrations and database management in a production setting.',
          ],
          tech: ['TypeScript', 'Next.js', 'Supabase', 'PostgreSQL'],
        },
      ],
      also: 'Also on my desk: a supply-chain management dashboard and a personal website for a client.',
    },
    {
      org: 'IIT Ropar',
      role: 'Summer research intern',
      when: 'Jul to Sep 2026',
      items: [
        {
          title: 'ViBe and AjraSakha',
          tone: 'yellow',
          summary:
            'Two full-stack web applications built by the team at IIT Ropar, on the MERN stack.',
          points: [
            'Built and integrated features as part of the development team.',
            'Worked across the front end, the back-end APIs and the database.',
          ],
          tech: ['MongoDB', 'Express', 'React', 'Node.js'],
        },
      ],
    },
  ],
};
