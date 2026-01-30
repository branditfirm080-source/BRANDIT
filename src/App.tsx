import { AnimatePresence } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import BottomNav from './components/BottomNav'
import CookieConsent from './components/CookieConsent'
import ConsultationModal from './components/ConsultationModal'
import About from './pages/About'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Home from './pages/Home'
import PaymentComplete from './pages/PaymentComplete'
import Pricing from './pages/Pricing'
import PricingService from './pages/PricingService'
import Process from './pages/Process'
import Services from './pages/Services'
import Splash from './pages/Splash'
import './App.css'

function App() {
  const location = useLocation()
  const [consultOpen, setConsultOpen] = useState(false)

  useEffect(() => {
    const open = () => setConsultOpen(true)
    // @ts-ignore - custom event without explicit typing
    window.addEventListener('consultation:open', open)
    return () => {
      // @ts-ignore
      window.removeEventListener('consultation:open', open)
    }
  }, [])

  useEffect(() => {
    if (!consultOpen) return
    const close = () => setConsultOpen(false)
    window.addEventListener('scroll', close, { passive: true })
    window.addEventListener('wheel', close, { passive: true })
    window.addEventListener('touchmove', close, { passive: true })
    return () => {
      window.removeEventListener('scroll', close)
      window.removeEventListener('wheel', close)
      window.removeEventListener('touchmove', close)
    }
  }, [consultOpen])

  return (
    <>
      <AnimatePresence mode="sync">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Splash />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/process" element={<Process />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/pricing/:key" element={<PricingService />} />
          <Route path="/payment/complete" element={<PaymentComplete />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      {location.pathname !== '/' ? <BottomNav /> : null}
      {location.pathname !== '/' ? <CookieConsent /> : null}
      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </>
  )
}

export default App
