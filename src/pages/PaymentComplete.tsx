import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Page from '../components/Page'

export default function PaymentComplete() {
  const [params] = useSearchParams()
  const reference = params.get('reference') || ''

  const [loading, setLoading] = useState(true)
  const [paid, setPaid] = useState(false)
  const [status, setStatus] = useState<string>('')
  const [error, setError] = useState<string>('')

  const title = useMemo(() => (paid ? 'PAYMENT SUCCESSFUL' : 'PAYMENT STATUS'), [paid])

  useEffect(() => {
    let alive = true

    async function run() {
      if (!reference) {
        setError('Missing payment reference.')
        setLoading(false)
        return
      }

      try {
        const resp = await fetch(`/api/paystack/verify?reference=${encodeURIComponent(reference)}`)
        const data = await resp.json().catch(() => null)
        if (!resp.ok || !data?.ok) {
          throw new Error(data?.error || 'Unable to verify payment')
        }

        if (!alive) return
        setPaid(Boolean(data.paid))
        setStatus(String(data.status || ''))
        setLoading(false)
      } catch (e: any) {
        if (!alive) return
        setError(e?.message || 'Unable to verify payment')
        setLoading(false)
      }
    }

    void run()

    return () => {
      alive = false
    }
  }, [reference])

  if (loading) {
    return (
      <div className="loaderOverlay" role="status" aria-live="polite" aria-label="Verifying payment">
        <div className="loaderWord" aria-hidden="true">
          <span>B</span>
          <span>r</span>
          <span>a</span>
          <span>n</span>
          <span>d</span>
          <span>I</span>
          <span>t</span>
        </div>
      </div>
    )
  }

  return (
    <Page title={title} lead={paid ? 'We will contact you immediately.' : 'We are checking your payment status.'}>
      <section className="homeSection">
        <div className="card" style={{ marginTop: 14 }}>
          {paid ? (
            <>
              <h3 className="cardTitle">Thank you</h3>
              <p className="cardText" style={{ marginTop: 8 }}>
                Your payment was successful. We will contact you immediately.
              </p>
              <p className="cardText" style={{ marginTop: 8 }}>
                Reference: <strong>{reference}</strong>
              </p>
            </>
          ) : (
            <>
              <h3 className="cardTitle">Payment not confirmed</h3>
              <p className="cardText" style={{ marginTop: 8 }}>
                Status: <strong>{status || 'unknown'}</strong>
              </p>
              <p className="cardText" style={{ marginTop: 8 }}>
                Reference: <strong>{reference}</strong>
              </p>
              {error ? (
                <p className="cardText" style={{ marginTop: 8 }}>
                  {error}
                </p>
              ) : null}
            </>
          )}

          <div className="ctaActions" style={{ marginTop: 14 }}>
            <Link className="btn btn--primary" to="/pricing">
              Back to Pricing
            </Link>
            <Link className="btn" to="/home">
              Go Home
            </Link>
          </div>
        </div>
      </section>
    </Page>
  )
}
