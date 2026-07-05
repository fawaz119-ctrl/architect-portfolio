import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Link to={`/projects/${project.id}`} className="group block">
        <div className="overflow-hidden bg-surface aspect-[4/3]">
          {project.coverImageUrl ? (
            <img
              src={project.coverImageUrl}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-muted">
              No image
            </div>
          )}
        </div>
        <div className="title-block pt-3 flex items-baseline justify-between gap-4">
          <div>
            <p className="font-display text-lg leading-tight">{project.title}</p>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-muted mt-1">
              {project.category} — {project.location}
            </p>
          </div>
          <span className="font-mono text-xs text-muted shrink-0">{num} / {project.year}</span>
        </div>
      </Link>
    </motion.div>
  )
}
