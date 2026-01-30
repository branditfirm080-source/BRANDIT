import { motion, useReducedMotion } from 'framer-motion'
import type { PropsWithChildren } from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page'

type RevealProps = PropsWithChildren<{ delay?: number }>

function Reveal({ children, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0.2 : 0.6, delay: reduceMotion ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function Blog() {
  const reduceMotion = useReducedMotion()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), reduceMotion ? 200 : 900)
    return () => clearTimeout(t)
  }, [reduceMotion])

  return (
    <Page title="BLOG" lead="Insights on brand clarity, consistency, and execution.">
      {loading && (
        <div className="loaderOverlay" role="status" aria-live="polite" aria-label="Loading">
          <div className="loaderWord" aria-hidden="true"><span>B</span><span>r</span><span>a</span><span>n</span><span>d</span><span>I</span><span>t</span></div>
        </div>
      )}
      <section className="homeSection">
        <div className="sectionHeader">
          <h2 className="sectionTitle">What we write about</h2>
          <p className="sectionSubtitle">Short, practical insights you can apply immediately.</p>
        </div>

        <div className="grid grid--2">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">Brand strategy</h3>
              <p className="cardText">Positioning, messaging, and building a brand people remember.</p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card">
              <h3 className="cardTitle">Identity & design</h3>
              <p className="cardText">Visual systems, consistency, and credibility through design.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card">
              <h3 className="cardTitle">Digital presence</h3>
              <p className="cardText">Content, management, and how to show up intentionally online.</p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="card">
              <h3 className="cardTitle">Personal branding</h3>
              <p className="cardText">Authority, influence, and visibility for founders and creators.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection section--tint">
        <Reveal>
          <div className="ctaCard">
            <div>
              <h2 className="ctaTitle">Blog posts launching soon.</h2>
              <p className="ctaText">Until then, book a consultation and let’s build your brand properly.</p>
            </div>
            <div className="ctaActions">
              <Link
                to="/contact"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault()
                  // @ts-ignore custom event
                  window.dispatchEvent(new Event('consultation:open'))
                }}
              >
                Book a free consultation
              </Link>
              <Link to="/services" className="btn">Explore Services</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </Page>
  )
}
