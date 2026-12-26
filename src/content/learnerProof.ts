/**
 * Social proof: what learners say, in their own words, with a link to the
 * LinkedIn post where there is one. Quotes are verbatim, lightly
 * tidied for grammar, never rewritten. Source: the public LinkedIn posts
 * collected after the SheBuilds International Women's Day campaign, and the
 * in-app completion feedback the three original testimonials came from.
 */

export interface Learner {
  name: string
  /** Short role, taken from her LinkedIn headline. */
  role: string
  /** Her LinkedIn profile photo, under public/learners. Initials show until the file exists. */
  photo?: string
  /** The post she wrote. */
  postUrl?: string
  /** No name was collected (workshop feedback forms), so the avatar shows a quote mark, not initials. */
  anonymous?: boolean
}

/** A verbatim excerpt of her LinkedIn post, in pieces, with the sentence that carries the proof marked. */
export interface LearnerPost {
  learner: Learner
  /** Our label for the card, in our words: what she built, or what the post is. */
  title: string
  /** The post this excerpt comes from, when it isn't the one on the learner. */
  postUrl?: string
  /** Pieces in order; a piece with `highlight` is shown with the brand highlighter. Cuts are marked with an ellipsis. */
  excerpt: ExcerptPiece[]
  /** The post's language when the excerpt is shown in English translation, e.g. "French". */
  translatedFrom?: string
}

/** One piece of a verbatim excerpt; a piece with `highlight` gets the brand highlighter. */
export interface ExcerptPiece {
  text: string
  highlight?: boolean
}

export interface LearnerQuote {
  learner: Learner
  quote: string
}

const jane: Learner = {
  name: 'Jane Tonal',
  role: 'Head of People freelance & Coach pro | Working on Count Me In',
  photo: '/learners/jane-tonal.jpg',
  postUrl:
    'https://www.linkedin.com/posts/jane-tonal_journaezedesdroitsdesfemmes-ia-vibecoding-share-7431713517155545090-lYKP/',
}

const grace: Learner = {
  name: 'Grace Hall, MBA',
  role: 'Lead full stack software engineer',
  photo: '/learners/grace-hall.jpg',
  postUrl:
    'https://www.linkedin.com/posts/gracesmall_shebuilds-little-parrot-ugcPost-7406435400921006080-iQQ-/',
}

export const learnerRecommendationPosts: LearnerPost[] = [
  {
    learner: jane,
    title: 'A recommendation to French-speaking women in product',
    // Her post is in French: "Je partage ça ici parce que je parle beaucoup d'IA. Et je sais que ça peut
    // paraître inaccessible. Je l'ai testée et cette formation est précisément le contraire. Accessible.
    // Pratique. … PS : ils ne m'ont pas rémunéré pour ce post, je partage car ça mérite de l'être :)"
    excerpt: [
      {
        text: "I'm sharing this here because I talk a lot about AI. And I know it can seem out of reach. ",
      },
      {
        text: 'I tested it and this course is precisely the opposite. Accessible. Practical.',
        highlight: true,
      },
      {
        text: " … PS: they didn't pay me for this post, I'm sharing because it deserves it.",
      },
    ],
    translatedFrom: 'French',
  },
  {
    learner: grace,
    title: "A lead engineer's verdict on the course design",
    excerpt: [
      { text: 'What I appreciate most is that ' },
      { text: "this isn't a course you skim.", highlight: true },
      {
        text: " It's a hands-on micro-course that compels engagement in both thinking and building in tight, intentional increments. … Each challenge is time-boxed, ",
      },
      {
        text: 'making it incredibly practical for those balancing work, life, or caregiving responsibilities.',
        highlight: true,
      },
    ],
  },
  {
    learner: {
      name: 'Marisha Drayton',
      role: 'Curator of CoolJobs',
      photo: '/learners/marisha-drayton.jpg',
      postUrl:
        'https://www.linkedin.com/posts/marisha-drayton_iwd2026-womenintech-littleparrot-ugcPost-7437804722465505282-9YqQ/',
    },
    title: 'A review after the first challenge',
    excerpt: [
      {
        text: 'Completing the "Build a Lovable App" lesson, first challenge, didn\'t feel like you\'re even learning. ',
      },
      {
        text: 'I remembered everything I was taught because the structure of the lesson made perfect sense.',
        highlight: true,
      },
    ],
  },
  {
    learner: {
      name: 'Claire Ma',
      role: 'Communications and employee engagement, Staffbase',
      photo: '/learners/claire-ma.jpg',
      postUrl:
        'https://www.linkedin.com/posts/chloe-falcon-2b2885251_shoutout-claire-ma-and-the-other-wonderful-share-7435755883760037889-RHgU/',
    },
    title: 'A share from someone who calls herself bad at tech',
    excerpt: [
      {
        text: 'I suck at tech-y stuff. Duh, I majored in creative writing. … On that note, this ',
      },
      {
        text: 'cute little vibe coding course is too cool not to share',
        highlight: true,
      },
      {
        text: " … It's made for total newbies who want to get a basic grasp of ",
      },
      { text: 'coding cool things with AI', highlight: true },
      {
        text: ". (btw this isn't an ad!! i just wanted to share the joy of finding cool, free courses online)",
      },
    ],
  },
]

/** Quotes from in-app course feedback, so there is no post to link to. */
const sesha: Learner = {
  name: 'Sesha Kadakia',
  role: 'Founder and CEO, Tangify',
  photo: '/learners/sesha-kadakia.jpg',
}

export const learnerFeedback: { learner: Learner; excerpt: ExcerptPiece[] }[] = [
  {
    learner: sesha,
    excerpt: [
      {
        text: 'The bite-sized breakdowns of core concepts were really helpful, they made the course very digestible and easy to understand. Also loved the quizzes for reinforcing concepts. ',
      },
      {
        text: "Fantastic course, may be the best I've seen so far!",
        highlight: true,
      },
    ],
  },
  {
    learner: {
      name: 'Michelle Grandville',
      role: 'Product manager, Volkswagen Group Digital Solutions',
      photo: '/learners/michelle-grandville.jpg',
    },
    excerpt: [
      {
        text: 'The content and exercises really helped me improve my understanding bit by bit.',
        highlight: true,
      },
      {
        text: ' I think as product managers, we often use ChatGPT to write posts or draft content, but we rarely take the time to realise that giving it proper context and more information makes everything much more productive.',
      },
    ],
  },
]

/**
 * Feedback forms after our workshops collect no names, so the person is
 * shown by what they were on the day and where. Spelling is corrected,
 * nothing else is changed.
 */
export interface WorkshopFeedback {
  learner: Learner
  excerpt: ExcerptPiece[]
}

/** Wey Wey Web, Málaga, November 2025: "Build your AI product coach", a hands-on workshop by Kinga and Tamas. */
const weyWeyWebParticipant: Learner = {
  name: 'Workshop participant',
  role: 'Wey Wey Web, Málaga, November 2025',
  anonymous: true,
}

const openToQuestions: WorkshopFeedback = {
  learner: weyWeyWebParticipant,
  excerpt: [
    {
      text: 'The course offers in-depth content, clear explanations, and very practical guidance, and the instructors were ',
    },
    { text: 'very open to answering questions.', highlight: true },
  ],
}

const warmTutors: WorkshopFeedback = {
  learner: weyWeyWebParticipant,
  excerpt: [
    { text: 'It was really inspiring and you are ' },
    { text: 'warm and generous tutors.', highlight: true },
  ],
}

/** The same person as openToQuestions, on which part of the workshop was most useful. */
const handsOn: WorkshopFeedback = {
  learner: weyWeyWebParticipant,
  excerpt: [
    { text: 'Hands-on approach. ' },
    {
      text: 'Learning by doing. Leave with something concrete.',
      highlight: true,
    },
  ],
}

/** NDC Porto, October 2025: the same hands-on workshop by Kinga and Tamas, from the conference's feedback. */
const ndcPortoFeedback: WorkshopFeedback = {
  learner: {
    name: 'Workshop participant',
    role: 'NDC Porto, October 2025',
    anonymous: true,
  },
  excerpt: [
    {
      text: 'Well prepared and planned and most importantly you gave opportunity to try by practising. ',
    },
    { text: 'So far best workshop at the conference.', highlight: true },
  ],
}

/** Beside "What's included" on the journey page. */
export const tutorFeedback: WorkshopFeedback[] = [openToQuestions, warmTutors]

const postsBy = (names: string[]): LearnerPost[] =>
  names
    .map((name) => learnerRecommendationPosts.find((post) => post.learner.name === name))
    .filter((post): post is LearnerPost => !!post)

/** "What learners say about how we teach" on the homepage: the posts about the teaching first. */
export const teachingPosts: LearnerPost[] = postsBy([
  'Grace Hall, MBA',
  'Marisha Drayton',
  'Jane Tonal',
  'Claire Ma',
])

/** The in-app feedback for the same section, the product manager first. */
export const teachingFeedback = [...learnerFeedback].reverse()

/** The workshop feedback for the same section. */
export const workshopQuotes: WorkshopFeedback[] = [openToQuestions, warmTutors, handsOn]

/** Under the journey card on the pricing page: named in-app feedback about the course itself. */
export const pricingFeedback: WorkshopFeedback = learnerFeedback[0]!

/** Under the founders line in the tech PM course hero: how the room felt in our workshops, and what people took away. */
export const techPmHeroFeedback = (): WorkshopFeedback[] => [
  moldovaWorkshopFeedback,
  openToQuestions,
  lisbonWorkshopFeedback,
]

/** Under "Who teaches it" on the tech PM course page: the workshop itself, and the tutors. */
export const techPmTeacherFeedback: WorkshopFeedback[] = [ndcPortoFeedback, warmTutors]

/** Tech Women Summit Moldova, October 2026: Tamas's workshop, feedback relayed by the organiser. */
export const moldovaWorkshopFeedback: WorkshopFeedback = {
  learner: {
    name: 'Workshop attendee',
    role: 'Tech Women Summit, Chișinău, October 2026',
    anonymous: true,
  },
  excerpt: [
    { text: 'Everyone in the room felt ' },
    {
      text: 'safe and encouraged to ask any type of question.',
      highlight: true,
    },
    {
      text: ' It was funny, it was inspiring, it was something new, interactive and definitely useful.',
    },
  ],
}

/**
 * Portugal Tech Week, Lisbon, 13 November 2026: the free first module as a
 * live workshop, from the in-app feedback form's "most useful" question. The
 * bracketed words stand in for the question.
 */
export const lisbonWorkshopFeedback: WorkshopFeedback = {
  learner: {
    name: 'Workshop attendee',
    role: 'Portugal Tech Week, Lisbon, November 2026',
    anonymous: true,
  },
  excerpt: [
    {
      text: 'The last stages when the app was fully up and running and we were inspecting logs and investigating [was very useful]. … It was good to start feeling comfortable searching and ',
    },
    { text: 'getting my own answers.', highlight: true },
  ],
}
