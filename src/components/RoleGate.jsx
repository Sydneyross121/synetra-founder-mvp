import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RoleGate({ allowedRoles, children }) {
  const { configured, role } = useAuth()

  if (!configured && !import.meta.env.PROD) return children
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}
