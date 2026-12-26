import type { FaqItem } from '@/components/FAQSection'
import { KINGA, TAMAS, withBioNote } from '@/content/teachers'
import { TECHNICAL_PM_OUTCOMES } from '@/content/technicalPmOutcomes'
import { littleParrotUrl } from '@/lib/littleParrot'

/**
 * Everything the tech PM course page and the homepage say about the course:
 * prices and dates, the modules by week, the FAQ, what's included, how it
 * works, who teaches it and the manager email. One place, so the two pages
 * never disagree.
 */
export const SITE_URL = 'https://productkind.com'
export const TECHNICAL_PM_SLUG = 'technical-foundations-for-product-managers'
export const PAGE_PATH = `/courses/${TECHNICAL_PM_SLUG}`

// The first cohort pays the founding price, later cohorts the full one. Prices
// include VAT.
export const PRICE_FULL = '€800'
export const PRICE_FOUNDING = '€590'
export const ENROLMENT_CLOSES = 'Friday 15 January 2027'
// Unlike a self-paced course, the refund window runs from the cohort's first day.
export const REFUND_LINE = '14-day refund from the cohort start, no questions asked'

export const HERO_BULLETS = TECHNICAL_PM_OUTCOMES

/** Why the course exists, between the hero and the module list. */
export const WHY = {
  title: 'Participate in technical discussions with confidence',
  paragraphs: [
    'You know your product well: who uses it, what they need and what problem it solves.',
    'Then you ask about a bug fix that’s been dragging on for weeks. A dev starts explaining how cache invalidation works, and a few sentences in, you both know you’ve stopped following. At that point they could tell you anything.',
    'AI can bring up the same feeling. You can build an MVP and still struggle to explain how it works.',
    'It’s hard to ask about any of this at work. It feels awkward to ask what the terminal does when you’re the one leading the product.',
    'We’ve distilled our three decades of combined experience in tech into just what you need to know.',
    'Technical knowledge can feel endless, but there are only a few types of tools you need to understand. Everything else is a variation on them.',
    'Often the biggest difference between you and a dev is that they’re used to trying things and breaking them.',
  ],
  listTitle: 'In 3 weeks, you’ll',
  list: [
    { emoji: '🪓', text: 'Break things on purpose' },
    {
      emoji: '👔',
      text: 'Join Animal Inc. as its PM, in each module a colleague brings you a new case to crack',
    },
    {
      emoji: '🔧',
      text: 'Use the tools your devs talk about with step-by-step guidance',
    },
    {
      emoji: '🤖',
      text: 'Use AI agents to help you understand and solve problems',
    },
    {
      emoji: '☁️',
      text: 'Work with a real product that has more than 3.3M lines of code and a cloud env',
    },
    {
      emoji: '🏢',
      text: 'Apply everything you learn to your own product at work',
    },
    {
      emoji: '💻',
      text: 'And yes, use the terminal a bit, so it stops feeling off-limits',
    },
  ],
}

/** One hands-on task in a module; `agent` marks the ones done with an AI agent. */
export interface Lab {
  text: string
  agent?: boolean
}

/**
 * The week headings of the module list, in order; each module's `when` names
 * its week. `setup` is the pre-work for enrolled learners, a checklist rather
 * than a numbered module, and `live` is the week's live session.
 */
export const WEEKS: {
  key: string
  label: string
  note: string
  setup?: { title: string; text: string; labs: Lab[] }
  live?: { title: string; when: string; text?: string }
}[] = [
  {
    key: 'Free, before the course',
    label: 'Before the course',
    note: 'The free first module, then the setup once you enrol',
    setup: {
      title: 'Get the product running on your laptop',
      text: 'You do this before the kickoff, with our help in our Discord community.',
      labs: [
        { text: 'Install what the product needs' },
        { text: 'Fork and clone the product from GitHub' },
        { text: 'Run the product on your laptop' },
      ],
    },
  },
  {
    key: 'Week 1',
    label: 'Week 1',
    note: '19 to 24 January 2027',
    live: {
      title: 'Live kickoff with Kinga & Tamas',
      when: 'Tuesday 19 January, 5pm to 6pm GMT',
      text: 'Meet Kinga, a lead product manager, and Tamas, a principal engineer. Then step into Animal Inc., where you’ll spend the next three weeks as the new product manager. Open the first two requests waiting for you: a security questionnaire from a prospect, and an integration the head of sales wants to say yes to. Then plan how the course fits around your work, and ask any questions you have.',
    },
  },
  {
    key: 'Week 2',
    label: 'Week 2',
    note: '25 to 31 January 2027',
    live: {
      title: 'Live office hour with Kinga & Tamas',
      when: 'Tuesday 26 January, 5pm to 6pm GMT',
      text: 'An hour focusing on your questions. Bring whatever this week’s modules or your Monday move raised, including questions about your own product, described without customer names or screenshots of real data. Send your questions by Friday, so we can prepare an answer or a short walkthrough. Tamas answers as an engineer would, and Kinga helps you from a product manager’s perspective.',
    },
  },
  {
    key: 'Week 3',
    label: 'Week 3',
    note: '1 to 7 February 2027',
    live: {
      title: 'Live office hour with Kinga & Tamas',
      when: 'Tuesday 2 February, 5pm to 6pm GMT',
      text: 'Another hour for your questions, in the same format as week 2.',
    },
  },
  {
    key: 'Final week',
    label: 'Final week',
    note: '8 to 9 February 2027',
    live: {
      title: 'Closing session with Kinga & Tamas',
      when: 'Tuesday 9 February, 5pm to 6pm GMT',
    },
  },
]

export const COHORT_START = 'Tuesday 19 January 2027'

/**
 * `after` is what the learner can do afterwards. The free module uses the
 * Maven Lightning Lesson's copy instead: why it's worth doing in `does`, and
 * its outcomes in `outcomes`. The course modules list their work as labs, and
 * end on a Monday move, the task on the learner's own product.
 */
export const MODULES: {
  when: string
  title: string
  after?: string
  does?: string
  outcomes?: { title: string; text: string }[]
  labs?: Lab[]
  mondayMove?: string
}[] = [
  {
    when: 'Free, before the course',
    title: 'GitHub for Product Managers to Work with AI Agents',
    does: 'GitHub is the foundation of collaborating as a team in the AI age. AI agents like Claude Code and Codex get their instructions and skills from Markdown files: text files you can write in everyday language. When you keep them on GitHub, your team can share them, improve them together and see exactly what changed. You’ll set it up on your own laptop and edit a real skill, with step-by-step guidance.',
    outcomes: [
      {
        title: 'Set up GitHub on your laptop, so you can work with AI agents',
        text: 'Clone a repository to your laptop, edit files in VS Code, save versions with Git and share them on GitHub.',
      },
      {
        title: 'Customise an AI skill, so your agent writes in your voice',
        text: 'Edit the Markdown file that tells an AI agent how to write, and define the tone and wording it should use or avoid.',
      },
      {
        title: 'Spot what an AI agent changed and undo what you don’t like',
        text: 'Use a diff to highlight what’s new, so you don’t have to reread the whole file, then push your version to GitHub.',
      },
    ],
  },
  {
    when: 'Week 1',
    title: 'How a web application works: the whole system',
    after: 'Name every service your product runs and every third party it sends data to.',
    labs: [
      { text: 'Follow one save, then map everything that runs' },
      { text: 'Where the data goes beyond the database' },
      { text: 'Fix the bug and create a pull request', agent: true },
    ],
    mondayMove: 'Map your own product’s architecture',
  },
  {
    when: 'Week 1',
    title: 'Take a fix through code review, CI checks and deployment',
    after: 'Tell a customer when a fix will reach them, and what could delay it.',
    labs: [
      { text: 'Address code review feedback and rerun CI checks', agent: true },
      { text: 'Merge, deploy and confirm it’s live' },
      { text: 'Publish a release note and roll it back' },
      {
        text: 'Build a release-note automation in GitHub Actions',
        agent: true,
      },
    ],
    mondayMove: 'Tour your team’s deployment pipeline',
  },
  {
    when: 'Week 2',
    title: 'Cut the hosting bill without hurting customers',
    after: 'Break down a product’s infrastructure, so you can facilitate cloud discussions.',
    labs: [
      { text: 'Read the production infrastructure', agent: true },
      { text: 'Review the hosting bill', agent: true },
      { text: 'See what a saving costs' },
    ],
    mondayMove: 'Find the three biggest lines on your own product’s cloud bill',
  },
  {
    when: 'Week 2',
    title: 'Test an API before Sales promises an integration',
    after:
      'Judge how much work an integration is and where it could fail, before your team commits to it.',
    labs: [
      { text: 'Find the session cookie and what local storage keeps' },
      { text: 'Send API requests, then break them on purpose' },
      { text: 'Receive a webhook' },
      { text: 'Build and test an integration prototype', agent: true },
      { text: 'Tell Sales what it would take to deliver the integration' },
    ],
    mondayMove: 'Check what your own product keeps in the browser',
  },
  {
    when: 'Week 3',
    title: 'Check an activation metric with SQL',
    after: 'Answer a data question with SQL, and spot when a dashboard number is wrong.',
    labs: [
      { text: 'Trace an analytics event to the dashboard' },
      { text: 'Write and check a SQL query', agent: true },
      { text: 'Explain what the activation figure can tell you' },
    ],
    mondayMove: 'Trace one of your own team’s metrics',
  },
  {
    when: 'Week 3',
    title: 'Answer a customer’s security review and decide whether to fix technical debt',
    after:
      'Answer a customer’s security questionnaire from what you’ve seen in the product, then recommend how engineering should spend one sprint before the renewal.',
    labs: [
      { text: 'Trace an open security alert', agent: true },
      { text: 'Draft security questionnaire answers', agent: true },
      { text: 'Compare what Sales and Engineering say' },
      {
        text: 'Decide what to tell the customer and how to spend the next sprint',
      },
    ],
    mondayMove: 'Create a workflow for one of your weekly tasks with an AI agent',
  },
]

/** Who the course is for, in three descriptions. */
export const PERSONAS = [
  'PMs who lose the thread when engineers explain why a feature takes longer than planned, and want to facilitate those discussions competently',
  'Founders building with engineers or AI who want to understand how their product gets built, shipped and measured',
  'PMs who found coding courses didn’t explain how a product works, and want to show their team or a future employer hands-on technical skills',
]

/** What a learner needs before the course starts. */
export const PREREQUISITES = [
  {
    title: 'A paid subscription for an AI agent: Claude, ChatGPT or GitHub Copilot',
    text: 'You’ll use an AI agent in every module, and a free plan could run out partway through one. The subscription isn’t included in the course price.',
  },
  {
    title: 'Experience working with engineers',
    text: 'Some experience working with an engineering team, as a product manager, product owner, founder or in a similar role.',
  },
  {
    title: 'A laptop you can install tools on',
    text: 'You’ll need admin access to a Mac or Windows laptop. If your work laptop blocks installs, ask your IT department for access before we start.',
  },
]

/** `text` is the plain-text answer for search engines, where the visible one has a link. */
export const FAQ: (FaqItem & { text?: string })[] = [
  {
    value: 'how-different',
    question: 'How is this different from other technical courses for product managers?',
    answer:
      'Most technical courses teach you to code or talk you through slides. In ours, you run a real product on your laptop and break things on purpose. You’ll talk to engineers and stakeholders with more confidence, because you’ve broken and fixed a product. We’re a lead PM and a principal engineer, and we’ve put our combined 30 years in tech into it.',
  },
  {
    value: 'showcase',
    question: 'How can I showcase the technical knowledge I gain from the course?',
    answer:
      'Your GitHub profile will show it. Every module ends with work committed to your own account, so your team, an employer or an investor can go to your profile and see what you did. You’ll also have real examples to talk through in a meeting or an interview, and a certificate to share with your employer or on LinkedIn.',
  },
  {
    value: 'how-long',
    question: 'I work full time, what’s the expected time commitment?',
    answer:
      'Around 6 hours a week for three weeks. We know, it’s a real commitment, but it will pay off. You’ll build technical confidence through hands-on practice. Each week has a 1-hour live session and about 5 hours of materials you can do in your own time. Before the course starts, you also do the free first module and get the product running on your laptop. You’ll have lifetime access to all course materials, so you can revisit them any time, even after the cohort ends.',
  },
  {
    value: 'miss-a-session',
    question: 'What happens if I can’t make a live session?',
    answer: 'We record every live session, and you can watch the recording whenever you need to.',
  },
  {
    value: 'time-zone',
    question: 'What if the live sessions don’t suit my time zone?',
    answer:
      'The four live sessions are on Tuesdays, 5pm to 6pm GMT (19 and 26 January, 2 and 9 February), and every one is recorded. Send your question by the Friday before, and we’ll prepare an answer you can watch in the recording. Between sessions, you can ask us anything in our Discord community.',
  },
  {
    value: 'too-technical',
    question: 'Will the course be too technical for me?',
    answer:
      'You don’t need any coding experience. Some parts will feel uncomfortable at first, especially installing the product on your laptop and using the terminal. That’s normal, and we’ll be with you every step of the way. We won’t let you get lost: you can always reach out with questions and concerns in these three weeks, and we’ll be there to help.',
  },
  {
    value: 'too-basic',
    question: 'Will the course be too basic? I already work closely with engineers.',
    answer:
      'If you already run your app in a development environment, most of it might feel familiar. If you already run your own env but haven’t gone beyond the frontend, you’ll do the things you usually hear about: read logs to find errors, distinguish a real CI failure from an unreliable test, deploy a fix, send API requests and check a metric with SQL.',
  },
  {
    value: 'learn-to-code',
    question: 'Will I learn to code?',
    answer:
      'You’ll read some code. In the first week you fix a bug with an AI agent, open a pull request, take the fix through a code review and deploy it. You won’t be learning a programming language, and nothing you change in the product reaches real users.',
  },
  {
    value: 'fictional-company',
    question: 'How does a fictional company help with my real product?',
    answer: (
      <>
        You learn more by doing than by listening. In a{' '}
        <a
          href="https://www.pnas.org/doi/10.1073/pnas.1319030111"
          className="font-semibold underline"
          target="_blank"
          rel="noreferrer"
        >
          review of 225 studies
        </a>
        , university students taught through lectures were 1.5 times more likely to fail than those
        who learned actively. At Animal Inc., you practise on your own copy of a real CRM, where no
        customer notices if you break it. Every module then ends with a task on your own product.
      </>
    ),
    text: 'You learn more by doing than by listening. In a review of 225 studies, university students taught through lectures were 1.5 times more likely to fail than those who learned actively. At Animal Inc., you practise on your own copy of a real CRM, where no customer notices if you break it. Every module then ends with a task on your own product.',
  },
  {
    value: 'cannot-install',
    question: 'I can’t install anything on my work laptop. Can I still join?',
    answer:
      'Yes, once you have access to install the tools. Email your IT department before the course starts and ask for access to install Git, VS Code, Node.js, Yarn, Docker and your AI agent. You can also use a personal Mac or Windows laptop. The course runs on your own copy of an open-source CRM, so you never touch your company’s code or data there.',
  },
  {
    value: 'cost',
    question: 'How much does it cost?',
    answer:
      '€590 for the first cohort, until enrolment closes on 15 January 2027, and €800 from the second cohort, VAT included. You can ask for a full refund up to 14 days after the cohort starts, for any reason. The price section above has the details and how to pay through your company.',
  },
  {
    value: 'payment-plan',
    question: 'Do you offer a payment plan?',
    answer:
      'Yes, you can pay in two instalments if it’s difficult to pay the full amount at once. Email us at hello@productkind.com before you enrol, and we’ll send you a code to pay the first half at the checkout. You’ll get access to everything from the start, and we’ll send you a link to pay the second half halfway through the course.',
  },
  {
    value: 'employer',
    question: 'Can my employer pay for it?',
    answer:
      'Yes. We invoice your company. Next to every Enrol button there’s an “Ask your employer to pay” link that opens a pre-written email for your manager with what you’ll learn, how much time it takes, what it costs and when enrolment closes.',
  },
  {
    value: 'need-to-be-technical',
    question: 'Do product managers need to be technical?',
    answer:
      'Not in the sense of writing code. In our discussions with product managers, they kept coming back to the same outcomes: explaining how their own product works, asking better questions and spotting complexity early. They also said again and again that getting good at a programming language was not the shortest route there.',
  },
  {
    value: 'how-technical',
    question: 'How technical should a product manager be?',
    answer:
      'Technical enough to follow an explanation, restate it accurately, ask what breaks and judge whether a proposed change is riskier than it sounds. You don’t need to design the architecture or choose the implementation. You do need to follow the trade-offs well enough to speak for the business and the customer while the team decides.',
  },
  {
    value: 'which-skills',
    question: 'What technical skills do product managers need?',
    answer:
      'There’s no single list. This course covers how a web app works, code review and deployment, cloud infrastructure and what it costs, APIs and integrations, SQL for product metrics, and security and technical debt. You also work with an AI agent in every module.',
  },
]

export const TPM_SLUG = TECHNICAL_PM_SLUG

/** The scannable facts in the hero. */
export const FACTS = [
  { label: 'Format', value: 'Cohort-based, 3 weeks' },
  { label: 'Starts', value: COHORT_START },
  { label: 'Effort', value: 'About 6 hours a week' },
  { label: 'Live sessions', value: 'Tuesdays, 5pm to 6pm GMT' },
]

/** What a place includes, next to the price ladder. */
export const INCLUDES = [
  'Six hands-on modules over three weeks',
  'Four live sessions with Kinga and Tamas, recorded',
  'The free first module, and help in our Discord community setting up your laptop before the course starts',
  'Lifetime access: go back to course content and exercises whenever you need to',
  'A private Discord community for your cohort, for support and peer exchange between sessions and beyond',
  'A GitHub profile that proves your technical skills: every module ends with real work committed to your own account',
  'A certificate to share with your employer or on LinkedIn',
]

/** How the course works, in three cards a reader can skim. */
export const HOW_IT_WORKS = [
  {
    title: 'Live sessions, 1 hour a week',
    text: 'Get answers to all your burning questions and have honest conversations with your cohort, on four Tuesdays from 5pm to 6pm GMT. They are all recorded, so a missed session is not a lost session.',
  },
  {
    title: 'Self-paced modules, 5 hours a week',
    text: 'Each week has two modules, worked through whenever you have time, in a real product running in a development environment on your laptop. You can ask questions in our community during the week.',
  },
  {
    title: 'Applied to your own product',
    text: 'Every module ends with a Monday move, a task on your own product at work, such as mapping its architecture or tracing one of your team’s metrics. It’s part of the five hours.',
  },
]

export const TEACHERS = [
  withBioNote(
    KINGA,
    'The course starts where she started: already working in tech, wanting to understand how software works.',
  ),
  TAMAS,
]

export const EMPLOYER_EMAIL = {
  title: 'Hands-on Technical Skills for Product Managers to Work with Engineers & AI Agents',
  url: `${SITE_URL}${PAGE_PATH}`,
  outcomes: [
    "follow our engineers' investigations, because I'll have read logs and traced a failed save to its cause myself",
    "coordinate releases and explain why a fix isn't live yet and what's next",
    'take part in discussions about our cloud infrastructure and what it costs',
    'test what an API can do before anyone promises a customer an integration',
    'answer data questions with SQL, and spot when a dashboard number is wrong',
    'work with AI agents on real tasks, and check every change they make',
  ],
  startsOn: COHORT_START,
  endsOn: 'Tuesday 9 February 2027',
  format:
    "How it works: six self-paced modules in a real product running in a development environment on my laptop, two a week, plus an hour-long live session every Tuesday from 5pm to 6pm GMT. It takes about 6 hours a week. Every module ends with a task on our own product, so you'll see each of these applied to our work during the course, not after. I'll also need a paid subscription for an AI agent (Claude, ChatGPT or GitHub Copilot), which isn't included in the price.",
  enrolmentCloses: '15 January 2027',
  fallbackPrice: PRICE_FOUNDING,
  fallbackDeadline: '15 January 2027',
  fallbackNextPrice: null,
}

export const SEO_TITLE =
  'Hands-on Technical Skills for Product Managers to Work with Engineers & AI Agents'
export const SEO_DESCRIPTION =
  'A three-week cohort-based course for product managers and founders: run a real product, ship a fix, test an API, check a metric with SQL and use AI agents.'

/** The founding cohort's price step, as the offer row and sticky bar show it. */
export const PRICE_STEP_LABEL = 'Founding cohort'
export const PRICE_DEADLINE = ENROLMENT_CLOSES

/** Checkout needs the real app, so it opens on Little Parrot. */
export const CHECKOUT_URL = littleParrotUrl(
  `/journey-checkout?${new URLSearchParams({ journey: TECHNICAL_PM_SLUG, returnTo: PAGE_PATH })}`,
)
