import React, { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'
import '../styles/Modal.css'

export default function AccessibleModal({
  title,
  eyebrow,
  description,
  onClose,
  children,
  className = '',
}) {
  const titleId = useId()
  const descriptionId = useId()
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return (
    <div
      className="uploadOverlay"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className={`uploadModal ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <div className="uploadModalHeader">
          <div>
            {eyebrow && <span className="libraryEyebrow">{eyebrow}</span>}
            <h2 id={titleId}>{title}</h2>
            {description && <p id={descriptionId}>{description}</p>}
          </div>
          <button
            ref={closeRef}
            className="closeUploadButton"
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}
