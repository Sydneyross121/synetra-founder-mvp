import React, { useState } from 'react'
import AccessibleModal from './AccessibleModal'
import { readinessStatus } from '../lib/readiness'
import '../styles/LearningReadiness.css'

const scale = [
  [
    '90–100%',
    'Strong',
    'Demonstrates strong knowledge across the relevant learning objectives.',
  ],
  [
    '80–89%',
    'On Track',
    'Good overall understanding with some areas worth reviewing.',
  ],
  [
    '70–79%',
    'Suggested Review',
    'One or more knowledge areas would benefit from additional review.',
  ],
  ['Below 70%', 'Priority Review', 'Additional learning is recommended.'],
]

export default function LearningReadinessExplanation({ score }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        className="readinessExplainButton"
        type="button"
        onClick={() => setOpen(true)}
      >
        How is this calculated?
      </button>
      {open && (
        <AccessibleModal
          title="Learning Readiness"
          eyebrow={`${score}% · ${readinessStatus(score)}`}
          description="A transparent educational signal based on the same shared scale used across Synetra."
          onClose={() => setOpen(false)}
          className="readinessModal"
        >
          <div className="readinessScale">
            {scale.map(([range, label, description]) => (
              <div className="readinessScaleRow" key={label}>
                <span>{range}</span>
                <div>
                  <strong>{label}</strong>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="readinessDomains">
            <strong>Domains considered</strong>
            <p>
              Anatomy · Procedure · Instrumentation · Device Knowledge ·
              Complications
            </p>
          </div>
          <p className="readinessDisclaimer">
            Learning Readiness is based on educational activity and knowledge
            checks across anatomy, procedure, instrumentation, device knowledge,
            and complications. It is not a measure of clinical competency,
            professional certification, or authorization to perform a procedure.
          </p>
        </AccessibleModal>
      )}
    </>
  )
}
