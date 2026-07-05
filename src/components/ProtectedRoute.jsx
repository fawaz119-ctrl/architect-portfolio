import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { isAdmin, loading } = useAuth()

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-32 font-mono text-xs uppercase tracking-widest2 text-muted">
        Checking access...
      </div>
    )
  }

  if (!isAdmin) return <Navigate to="/admin/login" replace />

  return children
}
