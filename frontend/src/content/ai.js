/**
 * content/ai.js
 *
 * "My J.A.R.V.I.S.": how Tamagno works with AI tools, for recruiters who
 * want to know. Keep every claim to something you can talk through in an
 * interview.
 */

export const ai = {
  title: 'My J.A.R.V.I.S.',
  subtitle:
    'Tony had J.A.R.V.I.S. I have Claude. Here’s how I actually use AI at work, and where I draw the line.',

  /** The little conversation typed out in the console panel. */
  console: [
    { who: 'me', text: 'J.A.R.V.I.S., what’s on the board today?' },
    { who: 'ai', text: 'Two API endpoints, one failing test and a migration, sir.' },
    { who: 'me', text: 'Start with the test. Show me the diff before you touch anything.' },
    { who: 'ai', text: 'As always, sir, a great pleasure watching you work.' },
  ],

  cards: [
    {
      id: 'claude-code',
      title: 'Claude Code, every day',
      text: 'I pair with Claude Code in the terminal to find my way around a new codebase, draft tests, refactor safely and get through the boring parts of a change. At EBS Global our repositories carry CLAUDE.md and AGENTS.md files, so the assistant follows the team’s rules, not its own.',
      tags: ['Claude Code', 'CLAUDE.md', 'Refactoring', 'Tests'],
    },
    {
      id: 'in-product',
      title: 'AI inside the product',
      text: 'I’ve shipped features on Gemini, OpenRouter and Hume AI. LangChain and LangGraph handle multi-step agent workflows; the Vercel AI SDK streams replies to the screen as they’re written.',
      tags: ['LLM APIs', 'LangGraph', 'Agents', 'Streaming'],
    },
    {
      id: 'automation',
      title: 'Automation',
      text: 'If I’ve done something three times, I script it. Repetitive work goes to scripts and small AI agents, so my time goes to the problems that need a person.',
      tags: ['Scripts', 'Agent workflows', 'Prompting'],
    },
    {
      id: 'the-rule',
      title: 'The rule',
      text: 'AI writes the first draft. I’m responsible for what ships. I read every diff, run the tests, and I can explain any line I commit in a code review.',
      tags: ['Code review', 'Ownership'],
    },
  ],
};
