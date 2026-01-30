import { motion, useReducedMotion } from 'framer-motion'
import type { PropsWithChildren } from 'react'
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

export default function Process() {
  return (
    <Page title="PROCESS" lead="Most studios skip it. Premium studios include it.">
      <section className="homeSection">
        <div className="sectionHeader">
          <h2 className="sectionTitle">How BrandIt works</h2>
          <p className="sectionSubtitle">A clear step-by-step process that builds a brand properly — then keeps it consistent.</p>
        </div>

        <div className="grid">
          <Reveal>
            <div className="card">
              <div className="kicker">STEP 1</div>
              <h3 className="cardTitle">Discovery & Positioning</h3>
              <p className="cardText">
                We clarify your purpose, audience, and perception — so every design and post has direction.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card">
              <div className="kicker">STEP 2</div>
              <h3 className="cardTitle">Brand Identity Development</h3>
              <p className="cardText">
                We translate the strategy into a strong identity: look, feel, tone, and a visual system that fits your market.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card">
              <div className="kicker">STEP 3</div>
              <h3 className="cardTitle">Guidelines & Assets</h3>
              <p className="cardText">
                We create the assets and standards that keep everything consistent — across design, messaging, and platforms.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="card">
              <div className="kicker">STEP 4</div>
              <h3 className="cardTitle">Brand Launch Content</h3>
              <p className="cardText">
                We plan launch content so your brand shows up with clarity from day one — not random posting.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="card">
              <div className="kicker">STEP 5</div>
              <h3 className="cardTitle">Monthly Presence Management</h3>
              <p className="cardText">
                We manage your online presence with consistent design, content, scheduling, and refinement — month after month.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection section--tint">
        <div className="sectionHeader">
          <h2 className="sectionTitle">What you get</h2>
          <p className="sectionSubtitle">Clarity first. Credibility next. Consistency always.</p>
        </div>
        <div className="grid grid--2">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">A brand that makes sense</h3>
              <p className="cardText">Positioning and messaging built to be understood quickly.</p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card">
              <h3 className="cardTitle">A brand that looks credible</h3>
              <p className="cardText">Identity, assets, and standards that feel intentional everywhere.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection">
        <Reveal>
          <div className="ctaCard">
            <div>
              <h2 className="ctaTitle">Want us to run the process with you?</h2>
              <p className="ctaText">Start with a consultation, then choose one-time setup or monthly management.</p>
            </div>
            <div className="ctaActions">
              <Link to="/services" className="btn">Explore Services</Link>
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
            </div>
          </div>
        </Reveal>
      </section>
    </Page>
  )
}
