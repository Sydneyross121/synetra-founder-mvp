import React from 'react'

export default function ComingSoonButton({ className = '', children }) {
  return (
    <button
      className={className}
      type="button"
      disabled
      title="Coming in a future Synetra phase"
    >
      {children}
      <span className="comingSoonLabel">Coming Soon</span>
    </button>
  )
}
