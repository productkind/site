import './Courses.css'

import { COHORT_TEXT, COHORT_TITLE } from '@/components/courses/coursesData'
import { TechnicalPmDoor } from '@/components/courses/TechnicalPmDoor'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SEO } from '@/components/SEO'

const CoursesHeading = ({ title, text }: { title: string; text: string }) => (
  <div className="container courses__heading-container">
    <div className="courses__heading">
      <h2 className="courses__heading-title">{title}</h2>
      <p className="courses__heading-text">{text}</p>
    </div>
  </div>
)

const Courses = () => (
  <div className="page">
    <SEO
      title="Courses | productkind"
      description="A hands-on, cohort-based course for product managers to understand the technical side of their product and work with engineers and AI agents."
      path="/courses"
    />
    <Navbar />

    <main>
      <section className="courses__hero">
        <div className="container">
          <h1 className="courses__title">Our courses</h1>
          <p className="courses__lead">
            A hands-on, cohort-based course to understand the technical side of your product, and
            work with engineers and AI agents with confidence.
          </p>
        </div>
      </section>

      <section className="courses__section">
        <CoursesHeading title={COHORT_TITLE} text={COHORT_TEXT} />
        <div className="container courses__content">
          <TechnicalPmDoor />
        </div>
      </section>
    </main>

    <Footer />
  </div>
)

export default Courses
