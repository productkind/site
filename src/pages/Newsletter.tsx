import './Newsletter.css'

import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SEO } from '@/components/SEO'

const Newsletter = () => (
  <div className="page">
    <SEO
      title="Newsletter: Lessons From Building With AI | productkind"
      description="A monthly newsletter on building apps and tools with AI: what we tried, what worked, what did not, and the practical lessons you can use in your own work."
      path="/newsletter"
    />
    <Navbar />

    <main className="container newsletter">
      <div className="newsletter__inner">
        <h1 className="newsletter__title">Subscribe to Articles on Building Products</h1>
        <p className="newsletter__lead">
          Kinga shares the practical lessons we’ve learned while building digital products, and
          honest reflections on what worked, what didn’t.
        </p>
        <p className="newsletter__note">
          Looking for new courses and other productkind news instead? That’s the productkind news,
          which you can join in the footer of this page.
        </p>

        <div className="newsletter__embed">
          <iframe
            src="https://productkind.substack.com/embed"
            width="480"
            height="320"
            title="Subscribe to Productkind Newsletter"
            className="newsletter__iframe"
          />
        </div>
      </div>
    </main>

    <Footer />
  </div>
)

export default Newsletter
