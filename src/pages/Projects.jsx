import React, { useEffect, useMemo, useState } from 'react'
import { getAllProjects } from '../lib/projects'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    getAllProjects()
      .then(setProjects)
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category).filter(Boolean))
    return ['All', ...Array.from(set)]
  }, [projects])

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-20">
      <p className="font-mono text-xs uppercase tracking-widest2 text-muted mb-2">Catalogue</p>
      <h1 className="font-display text-4xl md:text-5xl mb-10">Projects</h1>

      <div className="flex flex-wrap gap-3 mb-14 font-mono text-xs uppercase tracking-widest2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 border transition-colors ${
              filter === c ? 'bg-ink text-paper border-ink' : 'border-line text-muted hover:border-ink hover:text-ink'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="font-mono text-xs text-muted">Loading...</p>
      ) : filtered.length === 0 ? (
        <div className="border border-dashed border-line py-16 text-center font-mono text-xs uppercase tracking-widest2 text-muted">
          No projects in this category yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
