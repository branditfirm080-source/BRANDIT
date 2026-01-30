import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const TAGLINE = 'THE POWERHOUSE OF BRAND IDENTITY, DONE THE RIGHT WAY'

type Phase = 'enter' | 'exit'

export default function Splash() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('enter')

  const words = TAGLINE.split(' ')

  useEffect(() => {
    const exitAfterMs = reduceMotion ? 900 : 3400
    const navigateAfterMs = reduceMotion ? 1300 : 4200

    const exitTimer = window.setTimeout(() => setPhase('exit'), exitAfterMs)
    const navTimer = window.setTimeout(() => navigate('/home', { replace: true }), navigateAfterMs)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(navTimer)
    }
  }, [navigate, reduceMotion])

  return (
    <motion.section
      className="splash"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
        <div className="splash__bg" aria-hidden="true">
          <motion.div
            className="splash__orb splash__orb--a"
            animate={
              reduceMotion
                ? undefined
                : {
                    x: [0, 40, 0],
                    y: [0, -30, 0],
                    scale: [1, 1.08, 1],
                  }
            }
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="splash__orb splash__orb--b"
            animate={
              reduceMotion
                ? undefined
                : {
                    x: [0, -30, 0],
                    y: [0, 35, 0],
                    scale: [1, 1.12, 1],
                  }
            }
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="splash__orb splash__orb--c"
            animate={reduceMotion ? undefined : { rotate: [0, 8, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="splash__grid" />
        </div>

        <motion.div
          className="splash__content"
          animate={phase === 'exit' ? { opacity: 0, scale: 0.985 } : { opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0.25 : 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="splash__brand"
            initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: reduceMotion ? 0.25 : 0.85, delay: reduceMotion ? 0 : 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="splash__logoText" aria-label="BrandIt">
              BrandIt
            </div>
            <motion.div
              className="splash__divider"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0.25 : 0.9, delay: reduceMotion ? 0.05 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>

          <motion.p
            className="splash__tagline"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.03,
                  delayChildren: reduceMotion ? 0.1 : 0.65,
                },
              },
            }}
          >
            {words.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                className="splash__word"
                variants={{
                  hidden: { opacity: 0, y: 10, filter: 'blur(8px)' },
                  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                }}
                transition={{ duration: reduceMotion ? 0.2 : 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

          <motion.div
            className="splash__sheen"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={reduceMotion ? { opacity: 0.6 } : { opacity: [0.15, 0.65, 0.15], x: ['-30%', '30%', '-30%'] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
    </motion.section>
  )
}
