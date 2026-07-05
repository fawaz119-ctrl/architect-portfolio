import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { isAdmin } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="font-display text-xl tracking-tight">
          Studio Atelier
        </Link>

        <nav className="hidden md:flex items-center gap-10 font-mono text-xs uppercase tracking-widest2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `pb-1 border-b transition-colors ${
                  isActive ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to={isAdmin ? '/admin' : '/admin/login'}
            className="px-4 py-2 bg-ink text-paper hover:bg-accent transition-colors"
          >
            {isAdmin ? 'Dashboard' : 'Admin'}
          </Link>
        </nav>

        <button
          className="md:hidden font-mono text-xs uppercase tracking-widest2"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-line bg-paper px-6 py-6 flex flex-col gap-5 font-mono text-xs uppercase tracking-widest2">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <Link to={isAdmin ? '/admin' : '/admin/login'} onClick={() => setOpen(false)}>
            {isAdmin ? 'Dashboard' : 'Admin'}
          </Link>
        </nav>
      )}
    </header>
  )
}
