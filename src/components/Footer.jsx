import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-line mt-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row justify-between gap-8">
        <div>
          <p className="font-display text-2xl">Studio Atelier</p>
          <p className="font-mono text-xs text-muted mt-2 tracking-widest2 uppercase">
            Architecture &amp; Interiors — Colombo, Sri Lanka
          </p>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest2 text-muted flex flex-col gap-2">
          <span>hello@studioatelier.com</span>
          <span>+94 00 000 0000</span>
          <span>© {new Date().getFullYear()} Studio Atelier</span>
        </div>
      </div>
    </footer>
  )
}
