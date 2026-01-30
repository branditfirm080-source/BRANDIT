import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: join(__dirname, '.env') })

const app = express()

app.use(
  cors({
    origin: true,
    credentials: true,
  })
)
app.use(express.json({ limit: '1mb' }))

const PORT = Number(process.env.PORT || 8787)

function assertEnv(name) {
  const v = process.env[name]
  if (!v) throw new Error(`Missing env var: ${name}`)
  return v
}

async function createTransporter() {
  const user = assertEnv('EMAIL_USER')
  const passRaw = assertEnv('EMAIL_APP_PASSWORD')
  const pass = passRaw.replace(/\s+/g, '')

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
  })
}

app.post('/api/email/consultation', async (req, res) => {
  try {
    const to = process.env.EMAIL_TO || 'branditfirm080@gmail.com'
    const from = process.env.EMAIL_FROM || assertEnv('EMAIL_USER')

    const { subject, text } = req.body || {}

    if (!subject || typeof subject !== 'string') {
      return res.status(400).json({ ok: false, error: 'Missing subject' })
    }
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ ok: false, error: 'Missing text' })
    }

    const transporter = await createTransporter()
    await transporter.sendMail({ from, to, subject, text })
    return res.json({ ok: true })
  } catch (e) {
    return res.status(500).json({ ok: false, error: e?.message || 'Server error' })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    emailConfigured: Boolean(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD),
    paystackConfigured: Boolean(process.env.PAYSTACK_SECRET_KEY),
  })
})

app.post('/api/email/pricing', async (req, res) => {
  try {
    const to = process.env.EMAIL_TO || 'branditfirm080@gmail.com'
    const from = process.env.EMAIL_FROM || assertEnv('EMAIL_USER')

    const { subject, text } = req.body || {}

    if (!subject || typeof subject !== 'string') {
      return res.status(400).json({ ok: false, error: 'Missing subject' })
    }
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ ok: false, error: 'Missing text' })
    }

    const transporter = await createTransporter()
    await transporter.sendMail({
      from,
      to,
      subject,
      text,
    })

    return res.json({ ok: true })
  } catch (e) {
    return res.status(500).json({ ok: false, error: e?.message || 'Server error' })
  }
})

app.post('/api/paystack/initialize', async (req, res) => {
  try {
    const secret = assertEnv('PAYSTACK_SECRET_KEY')

    const { email, amountNaira, metadata } = req.body || {}

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ ok: false, error: 'Valid email is required' })
    }
    if (typeof amountNaira !== 'number' || !Number.isFinite(amountNaira) || amountNaira <= 0) {
      return res.status(400).json({ ok: false, error: 'Valid amountNaira is required' })
    }

    const amountKobo = Math.round(amountNaira * 100)

    const meta = metadata && typeof metadata === 'object' ? metadata : {}
    const label = typeof meta.referenceLabel === 'string' ? meta.referenceLabel : ''
    const custom_fields = label
      ? [
          {
            display_name: 'Service',
            variable_name: 'service',
            value: label,
          },
        ]
      : []

    const resp = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount: amountKobo,
        ...(typeof callbackUrl === 'string' && callbackUrl ? { callback_url: callbackUrl } : {}),
        metadata: {
          ...meta,
          custom_fields,
        },
      }),
    })

    const data = await resp.json()

    if (!resp.ok || !data?.status) {
      return res.status(502).json({ ok: false, error: data?.message || 'Paystack init failed' })
    }

    return res.json({ ok: true, authorization_url: data.data.authorization_url, reference: data.data.reference })
  } catch (e) {
    return res.status(500).json({ ok: false, error: e?.message || 'Server error' })
  }
})

app.post('/api/paystack/start', async (req, res) => {
  try {
    const secret = assertEnv('PAYSTACK_SECRET_KEY')

    const {
      email,
      amountNaira,
      metadata,
      serviceTitle,
      tierName,
      priceLabel,
      contactMethod,
      contactNumber,
      extraInfo,
      callbackUrl,
    } = req.body || {}

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ ok: false, error: 'Valid email is required' })
    }
    if (typeof amountNaira !== 'number' || !Number.isFinite(amountNaira) || amountNaira <= 0) {
      return res.status(400).json({ ok: false, error: 'Valid amountNaira is required' })
    }

    const amountKobo = Math.round(amountNaira * 100)
    const meta = metadata && typeof metadata === 'object' ? metadata : {}
    const label = typeof meta.referenceLabel === 'string' ? meta.referenceLabel : ''
    const custom_fields = label
      ? [
          {
            display_name: 'Service',
            variable_name: 'service',
            value: label,
          },
        ]
      : []

    const resp = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount: amountKobo,
        metadata: {
          ...meta,
          custom_fields,
        },
      }),
    })

    const data = await resp.json()

    if (!resp.ok || !data?.status) {
      return res.status(502).json({ ok: false, error: data?.message || 'Paystack init failed' })
    }

    const authorization_url = data.data.authorization_url
    const reference = data.data.reference

    let emailSent = true
    let emailError = null
    try {
      const to = process.env.EMAIL_TO || 'branditfirm080@gmail.com'
      const from = process.env.EMAIL_FROM || assertEnv('EMAIL_USER')
      const nowIso = new Date().toISOString()
      const subject = `Paystack payment started — ${serviceTitle || 'Service'}${tierName ? ` (${tierName})` : ''}`
      const text = [
        `Time (server): ${nowIso}`,
        `Amount: ₦${amountNaira}`,
        `Service: ${serviceTitle || '(unknown)'}`,
        `Tier: ${tierName || '(unknown)'}`,
        `Price label: ${priceLabel || '(none)'}`,
        '',
        `Paystack email: ${email}`,
        `Contact method: ${contactMethod || '(none)'}`,
        `Contact number: ${contactNumber || '(none)'}`,
        '',
        'Additional info:',
        (typeof extraInfo === 'string' && extraInfo.trim() ? extraInfo : '(none)'),
        '',
        `Reference: ${reference}`,
        `Authorization URL: ${authorization_url}`,
        '',
        'Metadata:',
        JSON.stringify(meta, null, 2),
      ].join('\n')

      const transporter = await createTransporter()
      await transporter.sendMail({ from, to, subject, text })
    } catch (e) {
      emailSent = false
      emailError = e?.message || 'Failed to send payment email'
    }

    return res.json({ ok: true, authorization_url, reference, emailSent, emailError })
  } catch (e) {
    return res.status(500).json({ ok: false, error: e?.message || 'Server error' })
  }
})

app.get('/api/paystack/verify', async (req, res) => {
  try {
    const secret = assertEnv('PAYSTACK_SECRET_KEY')
    const reference = req.query?.reference

    if (!reference || typeof reference !== 'string') {
      return res.status(400).json({ ok: false, error: 'Missing reference' })
    }

    const resp = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
      },
    })

    const data = await resp.json().catch(() => null)

    if (!resp.ok || !data?.status) {
      return res.status(502).json({ ok: false, error: data?.message || 'Paystack verify failed' })
    }

    const txn = data.data
    const status = txn?.status
    const paid = status === 'success'

    let emailSent = true
    let emailError = null

    if (paid) {
      try {
        const to = process.env.EMAIL_TO || 'branditfirm080@gmail.com'
        const from = process.env.EMAIL_FROM || assertEnv('EMAIL_USER')
        const nowIso = new Date().toISOString()

        const amountNaira = typeof txn?.amount === 'number' ? txn.amount / 100 : null
        const customerEmail = txn?.customer?.email
        const meta = txn?.metadata

        const subject = `Payment successful — ${meta?.referenceLabel || reference}`
        const text = [
          `Time (server): ${nowIso}`,
          `Status: ${status}`,
          `Reference: ${reference}`,
          '',
          `Amount: ${amountNaira ? `₦${amountNaira}` : '(unknown)'}`,
          `Customer email: ${customerEmail || '(unknown)'}`,
          '',
          'Metadata:',
          JSON.stringify(meta || {}, null, 2),
        ].join('\n')

        const transporter = await createTransporter()
        await transporter.sendMail({ from, to, subject, text })
      } catch (e) {
        emailSent = false
        emailError = e?.message || 'Failed to send success email'
      }
    }

    return res.json({ ok: true, paid, status, reference, emailSent, emailError })
  } catch (e) {
    return res.status(500).json({ ok: false, error: e?.message || 'Server error' })
  }
})

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
})
