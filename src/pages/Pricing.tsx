import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'
import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page'
import { pricingServices } from './pricingData'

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

export default function Pricing() {
  const services = useMemo(() => pricingServices, [])

  return (
    <Page title="PRICING" lead="Choose a service, then pick a tier.">
      <section className="homeSection">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Pricing</h2>
          <p className="sectionSubtitle">Tap Proceed on any service to view tiers and next steps.</p>
        </div>

        <div className="grid grid--2">
          {services.map((s, idx) => (
            <Reveal key={s.key} delay={idx * 0.04}>
              <div className="card">
                <h3 className="cardTitle">{s.title}</h3>
                <p className="cardText">{s.subtitle}</p>
                <div className="ctaActions">
                  <Link className="btn btn--primary" to={`/pricing/${s.key}`}>Proceed</Link>
                  <Link to="/services" className="btn">View Services</Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </Page>
  )
}
