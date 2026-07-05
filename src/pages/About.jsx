import React from 'react'

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10 py-20">
      <p className="font-mono text-xs uppercase tracking-widest2 text-muted mb-2">About</p>
      <h1 className="font-display text-4xl md:text-5xl mb-10">The Practice</h1>

      <p className="font-body text-lg leading-relaxed text-ink/90 mb-6">
        Studio Atelier is an architecture practice based in Colombo, working across
        residential, commercial, interior and landscape projects. Every project starts
        from the same question: how will someone actually move through this space,
        day to day, in the years after we've left the site.
      </p>
      <p className="font-body text-lg leading-relaxed text-ink/90 mb-6">
        Replace this paragraph with your own background, philosophy, and the kind of
        work you want to be known for. Keep it to two or three short paragraphs —
        visitors read this page to decide whether to reach out, not to read a resume.
      </p>

      <div className="grid sm:grid-cols-3 gap-8 mt-16 title-block pt-10 font-mono text-xs uppercase tracking-widest2">
        <div>
          <p className="text-muted mb-1">Founded</p>
          <p className="text-ink text-base normal-case">2020</p>
        </div>
        <div>
          <p className="text-muted mb-1">Based in</p>
          <p className="text-ink text-base normal-case">Colombo, Sri Lanka</p>
        </div>
        <div>
          <p className="text-muted mb-1">Focus</p>
          <p className="text-ink text-base normal-case">Residential · Commercial · Interiors</p>
        </div>
      </div>
    </div>
  )
}
