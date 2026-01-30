import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { PropsWithChildren } from 'react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import Footer from '../components/Footer'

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
      transition={{
        duration: reduceMotion ? 0.2 : 0.7,
        delay: reduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const reduceMotion = useReducedMotion()
  const heroRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] })
  const sheenX = useTransform(scrollYProgress, [0, 1], ['-25%', '25%'])
  const sheenOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.35, 0.6, 0.35])

  return (
    <div className="home">
      <SiteHeader />

      <section className="homeHero">
        <div className="container">
          <motion.div
            className="heroCard"
            ref={heroRef}
            initial={{ opacity: 0, y: 18, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: reduceMotion ? 0.25 : 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="heroCard__inner">
              <div className="kicker">Brand Building & Management Studio</div>

              <h1 className="heroTitle">
                <span className="heroTitle__highlight">
                  Be <span className="heroTitle__accent heroTitle__accent--pulse">remembered</span> — the right way.
                </span>
                <br />
                Build your brand properly. Manage how it shows up, consistently.
              </h1>

              <p className="heroLead">
                BrandIt helps startups, growing businesses, and individuals create a clear brand identity — then maintain a
                consistent, memorable presence over time.
              </p>

              <div className="heroActions">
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
                <a href="#who" className="btn">
                  Explore
                </a>
              </div>

              <div className="chipRow" aria-label="Who we help">
                <div className="chip">Startups building from scratch</div>
                <div className="chip">Growing businesses that feel scattered</div>
                <div className="chip">Personal brands that want authority</div>
              </div>
            </div>
            <motion.div className="heroSheen" style={{ x: sheenX, opacity: sheenOpacity }} aria-hidden="true" />
          </motion.div>
        </div>
      </section>

      <section id="who" className="homeSection">
        <div className="container">
          <div className="sectionHeader">
            <h2 className="sectionTitle">Who BrandIt helps</h2>
            <p className="sectionSubtitle">
              You don’t just need designs — you need a brand that’s clear, consistent, and instantly recognizable.
            </p>
          </div>

          <div className="grid">
            <Reveal>
              <div className="card">
                <h3 className="cardTitle">Startups</h3>
                <p className="cardText">Launch with a foundation that makes sense — positioning first, then visuals.</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="card">
                <h3 className="cardTitle">Growing businesses</h3>
                <p className="cardText">Fix scattered messaging and inconsistent content so your brand feels intentional.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card">
                <h3 className="cardTitle">Personal brands</h3>
                <p className="cardText">Become memorable online with clarity, authority, and a cohesive visual identity.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="what" className="homeSection section--tint">
        <div className="container">
          <div className="sectionHeader">
            <h2 className="sectionTitle">What BrandIt does</h2>
            <p className="sectionSubtitle">
              Two stages that work together: build the brand properly, then manage its presence consistently.
            </p>
          </div>

          <div className="grid grid--2">
            <Reveal>
              <div className="card">
                <h3 className="cardTitle">Phase 1 — Brand Positioning & Branding (one-time)</h3>
                <p className="cardText">We set direction first — then build assets that bring it to life.</p>
                <ul className="list">
                  <li>Consultation & strategy (purpose, audience, perception)</li>
                  <li>Logo + brand theme (colors, typography, visual direction)</li>
                  <li>Flyers, banner, motion advert, content calendar, website</li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.07}>
              <div className="card">
                <h3 className="cardTitle">Phase 2 — Social Media Management (monthly)</h3>
                <p className="cardText">We keep your brand visible and consistent — without random posting.</p>
                <ul className="list">
                  <li>Content strategy (what to post, why, and how often)</li>
                  <li>Design + creation (carousels, visuals, edited videos)</li>
                  <li>Scheduling + consistency management across platforms</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="why" className="homeSection section--tint">
        <div className="container">
          <div className="sectionHeader">
            <h2 className="sectionTitle">Why BrandIt</h2>
            <p className="sectionSubtitle">
              Philosophy: we don’t guess. We position, build systems, and protect brand consistency over time.
            </p>
          </div>

          <div className="grid">
            <Reveal>
              <div className="card">
                <h3 className="cardTitle">Positioning before aesthetics</h3>
                <p className="cardText">Design is powerful only when it reflects a clear purpose and perception.</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="card">
                <h3 className="cardTitle">Consistency beats randomness</h3>
                <p className="cardText">A brand becomes memorable through repetition — tone, visuals, and message.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card">
                <h3 className="cardTitle">Built to be scalable</h3>
                <p className="cardText">Standards, templates, and direction that make future content easier and cleaner.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="showcase" className="homeSection section--tint">
        <div className="container">
          <div className="sectionHeader">
            <h2 className="sectionTitle">Showcase preview</h2>
            <p className="sectionSubtitle">A glimpse of how a consistent system feels across surfaces.</p>
          </div>
          <div className="mosaic">
            <div className="mock mock--tall" />
            <div className="mock" />
            <div className="mock mock--wide" />
            <div className="mock" />
            <div className="mock" />
            <div className="mock mock--tall" />
          </div>
        </div>
      </section>


      <section id="cta" className="homeSection">
        <div className="container">
          <Reveal>
            <div className="ctaCard">
              <div>
                <h2 className="ctaTitle">Ready to build a brand that’s remembered?</h2>
                <p className="ctaText">
                  Start with a positioning consultation. We’ll clarify your direction, define how you should be perceived,
                  and build the identity that makes everything else easier.
                </p>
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
        </div>
      </section>
      <Footer />
    </div>
  )
}
