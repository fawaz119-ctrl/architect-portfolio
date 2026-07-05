import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject } from '../lib/projects'

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    getProject(id)
      .then(setProject)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return <div className="max-w-6xl mx-auto px-6 md:px-10 py-32 font-mono text-xs text-muted">Loading...</div>
  }

  if (!project) {
    return (
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-32 text-center">
        <p className="font-display text-3xl mb-4">Project not found</p>
        <Link to="/projects" className="font-mono text-xs uppercase tracking-widest2 border-b border-ink pb-1">
          ← Back to Projects
        </Link>
      </div>
    )
  }

  const gallery = project.images?.length ? project.images : (project.coverImageUrl ? [{ url: project.coverImageUrl }] : [])

  const specs = [
    ['Location', project.location],
    ['Year', project.year],
    ['Category', project.category],
    ['Area', project.area],
    ['Status', project.status],
  ].filter(([, v]) => v)

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-20">
      <Link to="/projects" className="font-mono text-xs uppercase tracking-widest2 text-muted hover:text-ink">
        ← Back to Projects
      </Link>

      <h1 className="font-display text-4xl md:text-6xl mt-6 mb-10 max-w-3xl">{project.title}</h1>

      {gallery.length > 0 && (
        <div className="mb-6 bg-surface aspect-[16/9] overflow-hidden">
          <img
            src={gallery[activeImage]?.url}
            alt={`${project.title} view ${activeImage + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {gallery.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-10">
          {gallery.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className={`shrink-0 w-24 h-16 overflow-hidden border-2 ${
                activeImage === i ? 'border-accent' : 'border-transparent'
              }`}
            >
              <img src={img.url} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-12 title-block pt-10">
        <div className="md:col-span-2">
          <p className="font-body text-lg leading-relaxed whitespace-pre-line text-ink/90">
            {project.description}
          </p>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest2">
          <p className="text-muted mb-4">Specification</p>
          <dl className="space-y-3">
            {specs.map(([label, value]) => (
              <div key={label} className="flex justify-between border-b border-line pb-2">
                <dt className="text-muted">{label}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
