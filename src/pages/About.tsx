import { motion, useReducedMotion } from 'framer-motion'
import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page'

type RevealProps = PropsWithChildren<{
  delay?: number
}>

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

export default function About() {
  return (
    <Page title="WE ARE BRANDIT." lead="The powerhouse for brand identity done the right way">
      <section className="homeSection">
        <div className="sectionHeader">
          <p className="sectionSubtitle">
            BrandIt exists to solve one problem: people and businesses want to be remembered online, but they don’t know how
            to build a clear brand or maintain a consistent presence. We help them do both — properly and intentionally.
          </p>
        </div>
        <Reveal>
          <div className="card">
            <p className="cardText">
              We don’t guess. We start with positioning — who you are, what you stand for, how you should look, sound, and be
              remembered. Everything you create after that becomes intentional.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="homeSection section--tint">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Mission & Vision</h2>
          <p className="sectionSubtitle">What guides our work every day.</p>
        </div>
        <div className="grid grid--2">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">Our Mission</h3>
              <p className="cardText">
                To empower businesses and personal brands with intentional identity and consistent execution that resonate,
                build recognition, and stand the test of time.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card">
              <h3 className="cardTitle">Our Vision</h3>
              <p className="cardText">
                To be the go-to partner for brand identity done the right way — known for clarity, consistency, and creative
                excellence.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection">
        <div className="sectionHeader">
          <h2 className="sectionTitle">The problem we solve</h2>
          <p className="sectionSubtitle">
            Many brands jump into posting and designing without direction. The result is noise: mixed visuals, scattered
            messaging, and an audience that doesn’t remember you.
          </p>
        </div>
        <div className="grid">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">Without positioning, it’s guesswork</h3>
              <p className="cardText">Design and content only work when they reflect a clear purpose and perception.</p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card">
              <h3 className="cardTitle">Inconsistency kills recognition</h3>
              <p className="cardText">Random posting creates confusion. Consistency creates memorability.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card">
              <h3 className="cardTitle">Execution needs systems</h3>
              <p className="cardText">Standards and direction keep tone, visuals, and messaging aligned across platforms.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection section--tint">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Our philosophy</h2>
          <p className="sectionSubtitle">Three pillars: clarity, consistency, and intentionality.</p>
        </div>
        <div className="grid">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">Clarity</h3>
              <p className="cardText">Know exactly who you are, who you serve, and how you should be perceived.</p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card">
              <h3 className="cardTitle">Consistency</h3>
              <p className="cardText">Look and sound the same everywhere so your brand becomes familiar faster.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card">
              <h3 className="cardTitle">Intentionality</h3>
              <p className="cardText">Every asset and post follows a strategy — no random content, no mixed signals.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Our approach</h2>
          <p className="sectionSubtitle">Not just design — we build the brand foundation and manage how it shows up over time.</p>
        </div>
        <div className="grid grid--2">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">Phase 1 — Brand Positioning & Branding</h3>
              <p className="cardText">One-time stage that sets direction and builds the assets.</p>
              <ul className="list">
                <li>Consultation & strategy (goals, audience, purpose, perception)</li>
                <li>Logo + brand theme (colors, typography, visual direction)</li>
                <li>Two flyers, one banner, one motion advert video</li>
                <li>One-week content calendar</li>
                <li>Portfolio or standard website</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.07}>
            <div className="card">
              <h3 className="cardTitle">Phase 2 — Social Media Management</h3>
              <p className="cardText">Monthly stage focused on consistent execution across platforms.</p>
              <ul className="list">
                <li>Content strategy (what to post, how often, message per post)</li>
                <li>Design & creation (carousels, visuals, edited videos)</li>
                <li>Scheduling & posting (planned, not random)</li>
                <li>Brand consistency management (tone, visuals, messaging)</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection">
        <Reveal>
          <div className="ctaCard">
            <div>
              <h2 className="ctaTitle">Let’s build your brand properly.</h2>
              <p className="ctaText">Start with a positioning consultation — then keep it consistent with us managing your presence.</p>
            </div>
            <div>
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
