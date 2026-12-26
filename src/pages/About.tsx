import './About.css'

import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SEO } from '@/components/SEO'

const About = () => (
  <div className="page">
    <SEO
      title="About productkind: Kinga Magyar and Tamas Kokeny"
      description="Kinga Magyar and Tamas Kokeny are the two-person team behind productkind. They write every course and teach women in business to build apps and tools with AI."
      path="/about"
    />
    <Navbar />

    <main className="container about">
      <section className="about__section about__section--intro">
        <h1 className="about__title">Who's Behind productkind</h1>

        <p className="about__lead">
          productkind is a small but mighty two-person team on a mission to help women build their
          own products, and their own income, with AI.
        </p>

        <figure className="about__figure">
          <img
            src="/images/founders.jpg"
            alt="Tamas Kokeny and Kinga Magyar, founders of productkind"
            className="about__photo"
          />
        </figure>

        <div className="about__text">
          <p>
            <strong>
              <a
                href="https://linkedin.com/in/kinga-magyar/"
                target="_blank"
                rel="noopener noreferrer"
                className="about__link"
              >
                Kinga Magyar
              </a>
            </strong>{' '}
            is the founder of productkind, offering online courses that teach technical skills with
            AI. Kinga spent over a decade in tech, starting in account management before learning to
            code and moving into product management. She knows firsthand that technical skills can
            be learned at any stage of your career, because she did it herself.
          </p>

          <p>
            She started productkind because she believes software is a form of power, and that power
            should be shared more widely. When a woman builds her own product, she earns her own
            income, solves problems her community has, and shows the women around her they can build
            too.
          </p>

          <p>
            <strong>
              <a
                href="https://linkedin.com/in/eggdice/"
                target="_blank"
                rel="noopener noreferrer"
                className="about__link"
              >
                Tamas Kokeny
              </a>
            </strong>{' '}
            is an educator at productkind, where he builds the courses and facilitates learning
            experiences. He spent over 15 years in tech as a software engineer and engineering
            leader, but his real passion has always been teaching. He co-founded Green Fox Academy,
            a coding school that graduated over 3,000 students into tech careers, and has spent more
            than a decade mentoring girls and women in STEM.
          </p>

          <p>
            He joined productkind because he's seen what happens when people who were told tech
            "isn't for them" get the right support. He wants more women to build software, because
            he's watched it change lives.
          </p>

          <p>
            Between them, they've built digital products, led teams, and helped thousands of people
            break into tech. Everything at productkind is shaped by what they've seen actually help
            people learn: practical skills, delivered with kindness.
          </p>
        </div>
      </section>

      <section className="about__section">
        <h2 className="about__subtitle">Our Approach</h2>

        <div className="about__text">
          <p>
            Much of tech education is built around urgency and comparison, creating a sense that
            you're already behind. We've seen how unhelpful that is, especially when you're trying
            to learn something new.
          </p>

          <p>
            At productkind, learning is calm, practical, and kind. Curiosity is encouraged. Mistakes
            are part of the process. Questions are always welcome. Courses are designed to be worked
            through in small, manageable steps, so you can learn at your own pace and apply what
            you're learning right away.
          </p>

          <p>
            We believe success in building with AI means gaining the confidence and skills to turn
            your idea into working software, creating your own opportunities, and knowing you can
            work through challenges as they come. That belief shapes how we design every course at
            productkind.
          </p>
        </div>
      </section>
    </main>

    <Footer />
  </div>
)

export default About
