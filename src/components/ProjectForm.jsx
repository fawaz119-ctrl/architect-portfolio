import React, { useState } from 'react'
import {
  createProject,
  updateProject,
  uploadProjectImage,
} from '../lib/projects'

const CATEGORIES = ['Residential', 'Commercial', 'Interior', 'Landscape', 'Institutional']
const STATUSES = ['Completed', 'Under Construction', 'Concept']

const emptyForm = {
  title: '',
  category: CATEGORIES[0],
  year: new Date().getFullYear().toString(),
  location: '',
  area: '',
  status: STATUSES[0],
  description: '',
  featured: false,
}

export default function ProjectForm({ initial, onDone, onCancel }) {
  const [form, setForm] = useState(initial ? { ...emptyForm, ...initial } : emptyForm)
  const [coverFile, setCoverFile] = useState(null)
  const [galleryFiles, setGalleryFiles] = useState([])
  const [saving, setSaving] = useState(false)
  const [progress, setProgress] = useState('')
  const [error, setError] = useState('')

  const isEdit = !!initial?.id

  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      let projectId = initial?.id
      let coverImageUrl = initial?.coverImageUrl || ''
      let coverImagePath = initial?.coverImagePath || ''
      let images = initial?.images || []

      if (!isEdit) {
        setProgress('Creating project...')
        const ref = await createProject({ ...form })
        projectId = ref.id
      }

      if (coverFile) {
        setProgress('Uploading cover photo...')
        const { url, path } = await uploadProjectImage(projectId, coverFile)
        coverImageUrl = url
        coverImagePath = path
      }

      if (galleryFiles.length) {
        setProgress(`Uploading ${galleryFiles.length} photo(s)...`)
        const uploaded = []
        for (const file of galleryFiles) {
          uploaded.push(await uploadProjectImage(projectId, file))
        }
        images = [...images, ...uploaded]
      }

      setProgress('Saving details...')
      await updateProject(projectId, {
        ...form,
        coverImageUrl,
        coverImagePath,
        images,
      })

      onDone()
    } catch (err) {
      console.error(err)
      setError('Something went wrong while saving. Please try again.')
    } finally {
      setSaving(false)
      setProgress('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-surface border border-line p-6 md:p-8">
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Title">
          <input
            required
            value={form.title}
            onChange={(e) => setField('title', e.target.value)}
            className="input"
          />
        </Field>
        <Field label="Category">
          <select value={form.category} onChange={(e) => setField('category', e.target.value)} className="input">
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Year">
          <input value={form.year} onChange={(e) => setField('year', e.target.value)} className="input" />
        </Field>
        <Field label="Location">
          <input value={form.location} onChange={(e) => setField('location', e.target.value)} className="input" />
        </Field>
        <Field label="Area (e.g. 3,200 sq ft)">
          <input value={form.area} onChange={(e) => setField('area', e.target.value)} className="input" />
        </Field>
        <Field label="Status">
          <select value={form.status} onChange={(e) => setField('status', e.target.value)} className="input">
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>
      </div>

      <Field label="Description">
        <textarea
          required
          rows={5}
          value={form.description}
          onChange={(e) => setField('description', e.target.value)}
          className="input"
        />
      </Field>

      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Cover photo">
          <input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] || null)} className="font-body text-sm" />
          {initial?.coverImageUrl && !coverFile && (
            <p className="font-mono text-[11px] text-muted mt-2">Current cover will stay unless you choose a new file.</p>
          )}
        </Field>
        <Field label="Gallery photos (multiple)">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))}
            className="font-body text-sm"
          />
        </Field>
      </div>

      <label className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest2">
        <input
          type="checkbox"
          checked={form.featured}
          onChange={(e) => setField('featured', e.target.checked)}
        />
        Feature on homepage
      </label>

      {error && <p className="font-mono text-xs text-red-700">{error}</p>}
      {progress && <p className="font-mono text-xs text-muted">{progress}</p>}

      <div className="flex gap-4 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-3 bg-ink text-paper font-mono text-xs uppercase tracking-widest2 hover:bg-accent transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Project'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="px-6 py-3 border border-line font-mono text-xs uppercase tracking-widest2 hover:border-ink transition-colors"
        >
          Cancel
        </button>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: #F7F5F0;
          border: 1px solid #C9C2B2;
          padding: 0.75rem 1rem;
          font-family: 'Archivo', sans-serif;
        }
        .input:focus {
          border-color: #1B1A17;
          outline: none;
        }
      `}</style>
    </form>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="font-mono text-xs uppercase tracking-widest2 text-muted block mb-2">{label}</label>
      {children}
    </div>
  )
}
