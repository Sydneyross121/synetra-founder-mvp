import React, { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import AccessibleModal from './AccessibleModal'
import { demoToolsEnabled } from '../config/demoTools'
import { useCompetency } from '../context/CompetencyContext'

export default function DemoResetControl({ compact = false }) {
  const [confirming, setConfirming] = useState(false)
  const [resetComplete, setResetComplete] = useState(false)
  const { resetDemoState } = useCompetency()

  if (!demoToolsEnabled) return null

  function confirmReset() {
    resetDemoState()
    setConfirming(false)
    setResetComplete(true)
    window.setTimeout(() => setResetComplete(false), 2500)
  }

  return (
    <>
      <button
        className={compact ? 'demoResetButton compact' : 'demoResetButton'}
        type="button"
        onClick={() => setConfirming(true)}
      >
        <RotateCcw size={15} /> Reset Demo State
      </button>
      {resetComplete && (
        <span className="demoResetNotice" role="status">
          Demo state reset
        </span>
      )}
      {confirming && (
        <AccessibleModal
          title="Reset Demo State?"
          eyebrow="FOUNDER DEMO TOOL"
          description="This restores learning activity and readiness demonstrations to their predefined starting values."
          onClose={() => setConfirming(false)}
          className="demoResetModal"
        >
          <div className="demoResetExplanation">
            <p>
              <strong>This will reset:</strong> competency scores, completed
              reviews, quiz attempts, learning-path progress, and mutable
              dashboard or educator demo activity.
            </p>
            <p>
              <strong>This will not delete:</strong> accounts, uploaded
              resources, approved content, or application configuration.
            </p>
          </div>
          <div className="uploadActions">
            <button
              className="cancelUploadButton"
              type="button"
              onClick={() => setConfirming(false)}
            >
              Cancel
            </button>
            <button
              className="confirmUploadButton"
              type="button"
              onClick={confirmReset}
            >
              <RotateCcw size={16} /> Reset Demo State
            </button>
          </div>
        </AccessibleModal>
      )}
    </>
  )
}
