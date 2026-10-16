import React from 'react'

export default function ProgressRing({ className, progress, children }) {
  const normalizedProgress = Math.min(100, Math.max(0, Number(progress) || 0))

  return (
    <div
      className={className}
      data-progress={normalizedProgress}
      style={{ '--progress': `${normalizedProgress}%` }}
      aria-label={`${normalizedProgress}% learning path progress`}
    >
      {children}
    </div>
  )
}
