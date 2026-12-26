import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { OpenWingsScholarship } from '@/components/scholarship/OpenWingsScholarship'
import { SEO } from '@/components/SEO'

const Scholarship = () => (
  <div className="page">
    <SEO
      title="Open Wings Scholarship: Free Access to productkind"
      description="Every course sold helps fund free access for someone facing financial or structural barriers to learning. No proof required, just share your context."
      path="/scholarship"
    />
    <Navbar />
    <main>
      <OpenWingsScholarship />
    </main>
    <Footer />
  </div>
)

export default Scholarship
