import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getAllProjects } from '../lib/projects'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllProjects()
      .then((all) => {
        const marked = all.filter((p) => p.featured)
        setFeatured((marked.length ? marked : all).slice(0, 3))
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative blueprint-grid border-b border-line">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-28 md:pt-36 md:pb-40">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs uppercase tracking-widest2 text-muted mb-6"
          >
            Studio Atelier — Est. Colombo
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl leading-[1.05] max-w-3xl"
          >
            Buildings drawn from how people actually live in them.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 max-w-xl text-muted font-body text-lg"
          >
            An architecture practice working across residential, commercial,
            interior and landscape projects — from first sketch to final walkthrough.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10"
          >
            <Link
              to="/projects"
              className="inline-block px-6 py-3 bg-ink text-paper font-mono text-xs uppercase tracking-widest2 hover:bg-accent transition-colors"
            >
              View Projects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-muted mb-2">
              Selected Work
            </p>
            <h2 className="font-display text-3xl md:text-4xl">Featured Projects</h2>
          </div>
          <Link to="/projects" className="hidden md:inline font-mono text-xs uppercase tracking-widest2 border-b border-ink pb-1">
            All Projects →
          </Link>
        </div>

        {loading ? (
          <p className="font-mono text-xs text-muted">Loading...</p>
        ) : featured.length === 0 ? (
          <div className="border border-dashed border-line py-16 text-center font-mono text-xs uppercase tracking-widest2 text-muted">
            No projects yet — sign in as admin to add the first one.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-10">
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        )}

        <Link to="/projects" className="md:hidden mt-10 inline-block font-mono text-xs uppercase tracking-widest2 border-b border-ink pb-1">
          All Projects →
        </Link>
      </section>
    </div>
  )
}
