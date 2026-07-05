import React, { useState } from 'react'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      // Loaded lazily so the bundle doesn't pay for it unless someone visits Contact.
      const emailjs = (await import('@emailjs/browser')).default
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message },
        PUBLIC_KEY
      )
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-20">
      <p className="font-mono text-xs uppercase tracking-widest2 text-muted mb-2">Get in touch</p>
      <h1 className="font-display text-4xl md:text-5xl mb-10">Start a Project</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="font-mono text-xs uppercase tracking-widest2 text-muted block mb-2">Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-surface border border-line px-4 py-3 font-body focus:border-ink"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-widest2 text-muted block mb-2">Email</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-surface border border-line px-4 py-3 font-body focus:border-ink"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-widest2 text-muted block mb-2">Message</label>
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-surface border border-line px-4 py-3 font-body focus:border-ink"
          />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-6 py-3 bg-ink text-paper font-mono text-xs uppercase tracking-widest2 hover:bg-accent transition-colors disabled:opacity-50"
        >
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </button>
        {status === 'sent' && <p className="font-mono text-xs text-accent">Message sent — thank you.</p>}
        {status === 'error' && <p className="font-mono text-xs text-red-700">Something went wrong. Please try again.</p>}
      </form>
    </div>
  )
}
