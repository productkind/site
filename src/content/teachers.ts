/**
 * Kinga and Tamas as the course pages present them: role, photo, bio and
 * the talks that let a buyer check who's teaching. A page can add a sentence
 * to a bio for its own reader.
 */
export interface Teacher {
  name: string
  role: string
  photo: string
  linkedin: string
  bio: string[]
  talks: { event: string; href: string }[]
}

const NDC_PORTO =
  'https://ndcporto.com/workshops/create-your-ai-product-coach-a-hands-on-workshop-for-writing-impactful-user-stories/06197802daa9'
const COPENHAGEN =
  'https://ndccopenhagen.com/agenda/part-12-create-your-ai-product-coach-a-hands-on-workshop-for-writing-impactful-user-stories-00i5/0u4mx6atlvo'

export const KINGA: Teacher = {
  name: 'Kinga Magyar',
  role: 'Lead product manager',
  photo: '/kinga-magyar.jpg',
  linkedin: 'https://linkedin.com/in/kinga-magyar/',
  bio: [
    'Kinga moved from luxury fashion into tech, joining Citrix as an account manager, then went to a coding bootcamp to understand how software works and moved into product management. She led teams on ecommerce, sales platforms and enterprise automation, most recently as a lead product manager, and has lived in six countries.',
    'She organises the ProductTank meetups in Lisbon and is a certified executive coach.',
  ],
  talks: [
    {
      event: 'Productized 2025',
      href: 'https://www.youtube.com/watch?v=WrImWJ0KsJM',
    },
    {
      event: 'Wey Wey Web 2025',
      href: 'https://2025.weyweyweb.com/workshops/build-your-ai-product-coach/',
    },
    { event: 'NDC Porto 2025', href: NDC_PORTO },
    { event: 'Copenhagen Developers Festival 2025', href: COPENHAGEN },
    {
      event: 'One Tech World 2025',
      href: 'https://www.youtube.com/watch?v=msJDZQAHNXY',
    },
    {
      event: 'Geek Girls Portugal 2024',
      href: 'https://www.youtube.com/watch?v=mnsurxpPbVc',
    },
  ],
}

export const TAMAS: Teacher = {
  name: 'Tamas Kokeny',
  role: 'Principal software engineer',
  photo: '/tamas-kokeny.jpg',
  linkedin: 'https://linkedin.com/in/eggdice/',
  bio: [
    'Tamas spent over 15 years as a software engineer and engineering leader, with technical roles at Datadog, Cazoo and Cloudera, and is a serial entrepreneur with a successful exit behind him.',
    'He co-founded Green Fox Academy, a coding bootcamp that graduated over 3,000 people into tech careers, and ran it as Head of Education. He has mentored women and girls in software development for more than a decade.',
  ],
  talks: [
    {
      event: 'Tech Women Summit 2026',
      href: 'https://www.instagram.com/reel/De1CnpDosbR/',
    },
    {
      event: 'Wey Wey Web 2025',
      href: 'https://www.youtube.com/watch?v=xPEmvEMcxk0',
    },
    { event: 'NDC Porto 2025', href: NDC_PORTO },
    { event: 'Copenhagen Developers Festival 2025', href: COPENHAGEN },
  ],
}

/** The same teacher with a sentence added to the end of the bio, for one page's reader. */
export const withBioNote = (teacher: Teacher, note: string): Teacher => ({
  ...teacher,
  bio: [...teacher.bio.slice(0, -1), `${teacher.bio[teacher.bio.length - 1]} ${note}`],
})
