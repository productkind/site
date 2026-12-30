/**
 * A shortened sample lab from module 2, "How a web application works", for
 * the course player demo. Each step uses one of the app's step types.
 */

export const DEMO_LESSON = {
  module: 'Module 2 · How a web application works',
  lab: 'Follow one save, then map everything that runs',
}

type BaseStep = { title: string }

export type DemoStep = BaseStep &
  (
    | {
        type: 'case'
        from: { name: string; role: string; initials: string }
        message: string
        after: string
      }
    | { type: 'diagram'; text: string; nodes: { label: string; detail: string }[] }
    | { type: 'tasks'; intro: string; tasks: string[]; hint: string }
    | {
        type: 'quiz'
        question: string
        options: string[]
        correctAnswer: number
        explanation: string
      }
    | { type: 'agent'; intro: string; prompt: string; answer: string[] }
    | { type: 'reflection'; description: string; placeholder: string }
    | { type: 'end'; description: string; mondayMove: string }
  )

export const DEMO_STEPS: DemoStep[] = [
  {
    type: 'case',
    title: 'A case from Customer Success',
    from: { name: 'Maya', role: 'Customer Success, Animal Inc.', initials: 'M' },
    message:
      'Hi! Pawsome Pets says that when they change their phone number in the CRM and refresh the page, the old number comes back. Can you find out where the save goes wrong? I’d love to tell them something better than “we’re looking into it”.',
    after:
      'In this lab you follow that one save through the whole system, on the copy of the CRM running on your laptop.',
  },
  {
    type: 'diagram',
    title: 'Where a save travels',
    text: 'When you click Save, the browser sends a request to the server. The server checks it and writes the change to the database. When you refresh, the browser asks the server to read the record back.',
    nodes: [
      { label: 'Browser', detail: 'The CRM page you click Save on' },
      { label: 'Server', detail: 'Checks the request and runs the code' },
      { label: 'Database', detail: 'Keeps the record for good' },
    ],
  },
  {
    type: 'tasks',
    title: 'Follow the save in the Network tab',
    intro: 'Tick each step once you’ve done it in your CRM.',
    tasks: [
      'Open the Network tab in your browser’s developer tools',
      'Change the phone number of Pawsome Pets and click Save',
      'Find the request the save sent, and open its response',
      'Refresh the page and find the request that reads the record back',
    ],
    hint: 'Stuck? The “Investigate a Bug in the Network Tab” cheat sheet in your toolkit walks you through it.',
  },
  {
    type: 'quiz',
    title: 'Where does it go wrong?',
    question:
      'The save request comes back successful, with the new number in its response. After a refresh, the read request returns the old number. Where should the engineers look first?',
    options: [
      'The browser, because it shows the wrong number',
      'Between the server and the database, because the change didn’t stay',
      'The network, because the request never left the laptop',
      'The styling of the phone number field',
    ],
    correctAnswer: 1,
    explanation:
      'The save reached the server and came back successful, so the browser and the network did their job. The read returns the old value, so the change never stuck in the database, or the read comes from somewhere else, like a cache. That’s where an engineer starts.',
  },
  {
    type: 'agent',
    title: 'Ask the AI agent',
    intro:
      'AI agents can read the whole codebase for you. Edit the prompt if you like, then run it.',
    prompt:
      'Explain to a product manager what happens in this codebase when someone saves a company’s phone number. Name each step the request passes through.',
    answer: [
      '1. The record page sends an update request with the new phone number.',
      '2. The API layer receives it and checks that you’re allowed to edit the record.',
      '3. A service writes the new value to the database.',
      '4. Recently read records are kept in a cache, so they can be served without asking the database. If the cache isn’t cleared after a save, a refresh shows the old number.',
    ],
  },
  {
    type: 'reflection',
    title: 'Write it up for the engineer',
    description:
      'Write two or three sentences for the bug report: what you did, what you saw, and where you think it goes wrong.',
    placeholder: 'I changed the phone number of Pawsome Pets and clicked Save. The save request…',
  },
  {
    type: 'end',
    title: 'Lab complete',
    description:
      'You followed one save through the whole system, and gave the engineers a bug report they can act on.',
    mondayMove: 'Map your own product’s architecture',
  },
]
