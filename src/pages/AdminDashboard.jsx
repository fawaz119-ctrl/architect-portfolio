import React, { useEffect, useState } from 'react'
import { getAllProjects, deleteProject, deleteProjectImage } from '../lib/projects'
import ProjectForm from '../components/ProjectForm'
import { useAuth } from '../context/AuthContext'

export default function AdminDashboard() {
  const { logout } = useAuth()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState('list') // list | add | edit
  const [editing, setEditing] = useState(null)

  async function refresh() {
    setLoading(true)
    const all = await getAllProjects()
    setProjects(all)
    setLoading(false)
  }

  useEffect(() => {
    refresh()
  }, [])

  async function handleDelete(project) {
    if (!confirm(`Delete "${project.title}"? This cannot be undone.`)) return
    await deleteProject(project.id)
    if (project.coverImagePath) await deleteProjectImage(project.coverImagePath)
    for (const img of project.images || []) {
      if (img.path) await deleteProjectImage(img.path)
    }
    refresh()
  }

  if (mode === 'add') {
    return (
      <Shell title="Add Project">
        <ProjectForm
          onDone={() => { setMode('list'); refresh() }}
          onCancel={() => setMode('list')}
        />
      </Shell>
    )
  }

  if (mode === 'edit' && editing) {
    return (
      <Shell title={`Edit — ${editing.title}`}>
        <ProjectForm
          initial={editing}
          onDone={() => { setMode('list'); setEditing(null); refresh() }}
          onCancel={() => { setMode('list'); setEditing(null) }}
        />
      </Shell>
    )
  }

  return (
    <Shell
      title="Dashboard"
      action={
        <div className="flex gap-4">
          <button
            onClick={() => setMode('add')}
            className="px-5 py-2.5 bg-ink text-paper font-mono text-xs uppercase tracking-widest2 hover:bg-accent transition-colors"
          >
            Add Project
          </button>
          <button
            onClick={logout}
            className="px-5 py-2.5 border border-line font-mono text-xs uppercase tracking-widest2 hover:border-ink transition-colors"
          >
            Sign Out
          </button>
        </div>
      }
    >
      {loading ? (
        <p className="font-mono text-xs text-muted">Loading...</p>
      ) : projects.length === 0 ? (
        <div className="border border-dashed border-line py-16 text-center font-mono text-xs uppercase tracking-widest2 text-muted">
          No projects yet — click "Add Project" to publish your first one.
        </div>
      ) : (
        <div className="divide-y divide-line border-t border-b border-line">
          {projects.map((p) => (
            <div key={p.id} className="flex items-center gap-6 py-5">
              <div className="w-20 h-14 bg-surface shrink-0 overflow-hidden">
                {p.coverImageUrl && <img src={p.coverImageUrl} alt="" className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-lg truncate">{p.title}</p>
                <p className="font-mono text-[11px] uppercase tracking-widest2 text-muted">
                  {p.category} — {p.year} {p.featured && '· Featured'}
                </p>
              </div>
              <div className="flex gap-3 shrink-0 font-mono text-xs uppercase tracking-widest2">
                <button onClick={() => { setEditing(p); setMode('edit') }} className="border-b border-ink pb-0.5">
                  Edit
                </button>
                <button onClick={() => handleDelete(p)} className="text-red-700 border-b border-red-700 pb-0.5">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Shell>
  )
}

function Shell({ title, action, children }) {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-20">
      <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-muted mb-2">Admin</p>
          <h1 className="font-display text-4xl">{title}</h1>
        </div>
        {action}
      </div>
      {children}
    </div>
  )
}
