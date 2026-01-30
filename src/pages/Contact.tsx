import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Page from '../components/Page'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const reduceMotion = useReducedMotion()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), reduceMotion ? 200 : 900)
    return () => clearTimeout(t)
  }, [reduceMotion])

  return (
    <Page title="CONTACT" lead="Start with a consultation. We’ll clarify your direction and build from there.">
      {loading && (
        <div className="loaderOverlay" role="status" aria-live="polite" aria-label="Loading">
          <div className="loaderWord" aria-hidden="true"><span>B</span><span>r</span><span>a</span><span>n</span><span>d</span><span>I</span><span>t</span></div>
        </div>
      )}
      <section className="homeSection">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Let’s talk</h2>
          <p className="sectionSubtitle">Tell us where you are now — and where you want your brand to be.</p>
        </div>

        <div className="grid grid--2">
          <div className="card">
            <h3 className="cardTitle">Best next step</h3>
            <p className="cardText">
              Book a consultation so we can audit your current presence, define your positioning, and recommend the right
              service format.
            </p>
            <div className="ctaActions">
              <Link to="/pricing" className="btn">View Pricing</Link>
              <Link to="/contact" className="btn btn--primary">Book a free consultation</Link>
            </div>
          </div>

          <div className="card">
            <h3 className="cardTitle">Send a message</h3>

            {sent ? (
              <p className="cardText">Message received. We’ll get back to you soon.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
                className="grid"
              >
                <div className="field">
                  <div className="label">Name</div>
                  <input className="input" name="name" required />
                </div>

                <div className="field">
                  <div className="label">Email</div>
                  <input className="input" name="email" type="email" required />
                </div>

                <div className="field">
                  <div className="label">You are</div>
                  <input className="input" name="type" placeholder="Business / Individual" />
                </div>

                <div className="field">
                  <div className="label">Message</div>
                  <textarea className="textarea" name="message" required />
                </div>

                <button type="submit" className="btn btn--primary">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Page>
  )
}
