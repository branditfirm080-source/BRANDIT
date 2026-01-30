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

export default function Services() {
  return (
    <Page
      title="SERVICES"
      lead="BrandIt helps individuals and businesses build clarity, identity, and digital presence through four service categories."
    >
      <section className="homeSection section--tint">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Service categories</h2>
          <p className="sectionSubtitle">Choose what you need now; add more as you grow.</p>
        </div>

        <div className="grid grid--2">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">1 — BRAND CONSULTATION</h3>
              <p className="cardText">For people who only need clarity and direction (without execution yet).</p>
              <strong>Includes:</strong>
              <ul className="list">
                <li>Brand audit & diagnostics</li>
                <li>Brand positioning recommendations</li>
                <li>Messaging & perception analysis</li>
                <li>Industry benchmarking</li>
                <li>Personal positioning guidance (for individuals)</li>
                <li>Action roadmap</li>
              </ul>
              <p className="cardText"><strong>Outcome:</strong> You understand what your brand needs, what’s missing, and how to move forward.</p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card">
              <h3 className="cardTitle">2 — PARTICULAR SERVICE (À LA CARTE)</h3>
              <p className="cardText">For people who already know what they want and only need one specific service.</p>
              <strong>Includes:</strong>
              <ul className="list">
                <li>Graphic design (flyers, banners, layouts)</li>
                <li>Website (portfolio or standard site)</li>
                <li>Content calendar</li>
                <li>Content write-up (copywriting)</li>
                <li>Content creation ideas</li>
                <li>Video editing</li>
              </ul>
              <p className="cardText"><strong>Outcome:</strong> You get the exact deliverable you need, without a full package.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card">
              <h3 className="cardTitle">3 — BRAND IDENTITY & ASSETS</h3>
              <p className="cardText">For creating the visual and communication materials.</p>
              <strong>Includes:</strong>
              <ul className="list">
                <li>Logo & identity system</li>
                <li>Color + typography system</li>
                <li>Style guide + brand theme</li>
                <li>Digital brand assets (banners, covers, flyers)</li>
                <li>Personal profile design kits (for individuals)</li>
                <li>Brand motion visuals</li>
                <li>Portfolio or website design (optional)</li>
              </ul>
              <p className="cardText"><strong>Outcome:</strong> A brand that looks intentional and credible everywhere.</p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="card">
              <h3 className="cardTitle">4 — DIGITAL PRESENCE & BRAND MANAGEMENT</h3>
              <p className="cardText">For maintaining consistency and visibility online.</p>
              <strong>Includes:</strong>
              <ul className="list">
                <li>Content strategy</li>
                <li>Content design + production</li>
                <li>Personal brand storytelling (for individuals)</li>
                <li>Page optimization</li>
                <li>Scheduling + publishing</li>
                <li>Analytics + refinement</li>
              </ul>
              <p className="cardText"><strong>Outcome:</strong> A consistent brand that builds recognition, trust, and influence over time.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Who it’s for</h2>
          <p className="sectionSubtitle">We work with businesses and individuals.</p>
        </div>
        <div className="grid grid--2">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">Businesses</h3>
              <p className="cardText">Startups & companies that need credibility and trust.</p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card">
              <h3 className="cardTitle">Individuals</h3>
              <p className="cardText">Founders, professionals, and creators who want influence and visibility.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection section--tint">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Service formats (how people can buy)</h2>
          <p className="sectionSubtitle">A simple buying journey. Choose the format that fits where you are.</p>
        </div>
        <div className="grid">
          <Reveal>
            <div className="card">
              <h3 className="cardTitle">A — One-Time Setup</h3>
              <p className="cardText">Consultation + Strategy + Branding</p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card">
              <h3 className="cardTitle">B — Monthly Management</h3>
              <p className="cardText">Brand execution & presence</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card">
              <h3 className="cardTitle">C — Consultation Only</h3>
              <p className="cardText">Clarity sessions without execution</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="homeSection">
        <Reveal>
          <div className="ctaCard">
            <div>
              <h2 className="ctaTitle">Ready to see packages and pricing?</h2>
              <p className="ctaText">Pick a one-time setup, monthly management, or consultation-only plan.</p>
            </div>
            <div>
              <Link to="/pricing" className="btn btn--primary">View Pricing</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </Page>
  )
}
