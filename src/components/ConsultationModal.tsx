import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function ConsultationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const reduceMotion = useReducedMotion()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [contactMethod, setContactMethod] = useState<'email' | 'phone'>('email')
  const [contactValue, setContactValue] = useState('')
  const [service, setService] = useState('')
  const [note, setNote] = useState('')

  async function sendConsultationEmail() {
    const subject = 'New consultation request — BrandIt'
    const text = [
      `Name: ${name}`,
      `Contact method: ${contactMethod}`,
      `Contact: ${contactValue}`,
      `Service: ${service}`,
      '',
      'Note:',
      note || '(none)',
    ].join('\n')

    const resp = await fetch('/api/email/consultation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, text }),
    })
    const raw = await resp.text().catch(() => '')
    const data = (() => {
      try {
        return raw ? JSON.parse(raw) : null
      } catch {
        return null
      }
    })()

    if (!resp.ok || !data?.ok) {
      window.alert(data?.error || raw || 'Failed to send. Please try again.')
      return false
    }
    return true
  }

  useEffect(() => {
    if (open) {
      setSubmitted(false)
      setLoading(true)
      setStep(0)
      setName('')
      setContactMethod('email')
      setContactValue('')
      setService('')
      setNote('')
      const t = setTimeout(() => setLoading(false), reduceMotion ? 200 : 800)
      return () => clearTimeout(t)
    } else {
      setSubmitted(false)
      setLoading(false)
    }
  }, [open, reduceMotion])

  if (!open) return null
  if (loading) {
    return (
      <div className="loaderOverlay" role="status" aria-live="polite" aria-label="Loading">
        <div className="loaderWord" aria-hidden="true">
          <span>B</span><span>r</span><span>a</span><span>n</span><span>d</span><span>I</span><span>t</span>
        </div>
      </div>
    )
  }

  return (
    <div className="modalOverlay" role="dialog" aria-modal="true" aria-label="Book a free consultation questionnaire">
      <div className="modalCard">
        <div className="modalHeader">
          <h3 className="modalTitle">Book a free consultation</h3>
          <button className="modalClose" aria-label="Close" onClick={onClose}>×</button>
        </div>

        {submitted ? (
          <div className="modalBody">
            <p className="cardText">Thanks — your request was submitted. We will follow up shortly.</p>
            <div className="modalActions">
              <button className="btn btn--primary" onClick={onClose}>Close</button>
            </div>
          </div>
        ) : (
          <div className="modalBody">
            {step === 0 && (
              <div className="field">
                <div className="label">Full name</div>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            )}
            {step === 1 && (
              <>
                <div className="field">
                  <div className="label">Preferred contact</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className={`btn${contactMethod === 'email' ? ' btn--primary' : ''}`}
                      type="button"
                      onClick={() => setContactMethod('email')}
                    >
                      Email
                    </button>
                    <button
                      className={`btn${contactMethod === 'phone' ? ' btn--primary' : ''}`}
                      type="button"
                      onClick={() => setContactMethod('phone')}
                    >
                      Phone number
                    </button>
                  </div>
                </div>
                <div className="field">
                  <div className="label">{contactMethod === 'email' ? 'Email' : 'Phone number'}</div>
                  <input
                    className="input"
                    type={contactMethod === 'email' ? 'email' : 'tel'}
                    placeholder={contactMethod === 'email' ? 'you@example.com' : '+234 ...'}
                    value={contactValue}
                    onChange={(e) => setContactValue(e.target.value)}
                    required
                  />
                </div>
              </>
            )}
            {step === 2 && (
              <div className="field">
                <div className="label">Service</div>
                <select className="input" value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="">Choose one</option>
                  <option value="all">All services</option>
                  <option value="positioning">Brand positioning</option>
                  <option value="branding">Branding / Identity</option>
                  <option value="smm">Social media management</option>
                  <option value="website">Website</option>
                </select>
              </div>
            )}
            {step === 3 && (
              <div className="field">
                <div className="label">Short note</div>
                <textarea
                  className="textarea"
                  placeholder="Tell us about your brand or the service you need."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
            )}

            <div className="modalActions">
              {step > 0 ? (
                <button className="btn" onClick={() => setStep((s) => s - 1)}>Back</button>
              ) : (
                <span />
              )}
              {step < 3 ? (
                <button
                  className="btn btn--primary"
                  onClick={() => setStep((s) => s + 1)}
                  disabled={
                    (step === 0 && !name.trim()) ||
                    (step === 1 && (
                      (contactMethod === 'email' && (!contactValue.includes('@') || contactValue.length < 5)) ||
                      (contactMethod === 'phone' && contactValue.replace(/\D/g, '').length < 7)
                    )) ||
                    (step === 2 && !service)
                  }
                >
                  Next
                </button>
              ) : (
                <button
                  className="btn btn--primary"
                  onClick={() => {
                    setLoading(true)
                    const t = setTimeout(async () => {
                      const ok = await sendConsultationEmail()
                      setLoading(false)
                      if (ok) setSubmitted(true)
                    }, reduceMotion ? 200 : 900)
                    return () => clearTimeout(t)
                  }}
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
