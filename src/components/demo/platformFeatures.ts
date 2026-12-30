import { Award, BookOpen, Bot, Laptop, ListChecks, Users } from 'lucide-react'

/** What the platform does. Only features the app has today. */
export const PLATFORM_FEATURES = [
  {
    Icon: Laptop,
    title: 'Hands-on labs in a real product',
    short: 'Hands-on labs in a real product',
    text: 'Every lab runs in a real open-source CRM in your own development environment, so you practise on software, not slides.',
  },
  {
    Icon: ListChecks,
    title: 'A step-by-step lesson player',
    short: 'Microlearning on your phone',
    text: 'Cases, explanations, checklists, quizzes with instant feedback and written answers, one step at a time.',
  },
  {
    Icon: Bot,
    title: 'AI agent exercises',
    short: 'AI agent exercises',
    text: 'Write prompts and run them on an AI agent inside the lesson, then check what it got right.',
  },
  {
    Icon: BookOpen,
    title: 'A toolkit to keep',
    short: 'Toolkit of cheat sheets and guides',
    text: 'The cheat sheets, guides and templates from every lesson, filterable, to come back to at work.',
  },
  {
    Icon: Award,
    title: 'Progress and certificates',
    short: 'Progress tracking and certificates',
    text: 'See where you are in every module, pick up where you left off, and get a certificate when you finish.',
  },
  {
    Icon: Users,
    title: 'Live sessions and workshops',
    short: 'Live sessions and workshops',
    text: 'Office hours and in-person workshops run on the same platform, with a presenter mode for the room.',
  },
]
