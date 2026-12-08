/**
 * content/stones.js
 *
 * Skills, sorted into the six Infinity Stones. Each stone has its colour, a
 * skill area, the skills themselves and a one-line note.
 */

export const stones = [
  {
    id: 'space',
    name: 'Space Stone',
    color: '#2F6BFF',
    area: 'Frontend',
    skills: ['React', 'Next.js', 'React Native', 'Expo', 'Redux', 'Tailwind CSS', 'HTML & CSS'],
    note: 'From a phone to an ultrawide monitor. The Tesseract opens portals; I make layouts that don’t break.',
  },
  {
    id: 'mind',
    name: 'Mind Stone',
    color: '#FFD23F',
    area: 'AI & ML',
    skills: ['LangChain', 'LangGraph', 'Vercel AI SDK', 'Claude API', 'Gemini API', 'Hugging Face', 'scikit-learn', 'TensorFlow basics'],
    note: 'Gives software a mind of its own. Unlike Ultron, mine stays on task.',
  },
  {
    id: 'reality',
    name: 'Reality Stone',
    color: '#E3263A',
    area: 'Backend',
    skills: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'WebSockets', 'Server-Sent Events', 'Auth & access control'],
    note: 'The part nobody sees and everybody depends on. No illusions, just APIs that hold up.',
  },
  {
    id: 'power',
    name: 'Power Stone',
    color: '#9146FF',
    area: 'Languages',
    skills: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C', 'SQL'],
    note: 'Java is where I do my DSA. TypeScript is where I do my day job. And yes, Cap, I watch my language.',
  },
  {
    id: 'time',
    name: 'Time Stone',
    color: '#19C37D',
    area: 'Tools',
    skills: ['Git & GitHub', 'Claude Code', 'Docker', 'Postman', 'VS Code', 'Vercel'],
    note: 'Git is the only Time Stone that works on Earth-616. One revert and it never happened.',
  },
  {
    id: 'soul',
    name: 'Soul Stone',
    color: '#FF7A1A',
    area: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Supabase', 'Firebase', 'Redis'],
    note: 'An app’s soul is its data. I design schemas like I’ll have to live with them, because I will.',
  },
];
