import React from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

export function ScoreItem({ label, value }) {
  return (
    <div className="scoreItem">
      <span>{label}</span>
      <strong>{value}%</strong>
    </div>
  )
}

export function PanelScore({ label, value }) {
  return (
    <div className="panelScore">
      <div>
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="panelScoreTrack">
        <div style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

export function LearningReviewCard({ section, complete, onComplete }) {
  const Icon = section.icon

  return (
    <section
      className={`learningSection ${complete ? 'completedSection' : ''}`}
    >
      <div className="learningSectionIcon">
        <Icon size={20} />
      </div>
      <div className="learningSectionContent">
        <div className="learningTitleRow">
          <h3>{section.title}</h3>
          {complete ? (
            <span className="reviewedBadge">
              <CheckCircle2 size={14} />
              Reviewed
            </span>
          ) : (
            <span className="reviewPoints">+{section.points} competency</span>
          )}
        </div>
        <p>{section.content}</p>
        <button
          className="reviewButton"
          type="button"
          disabled={complete}
          onClick={onComplete}
        >
          {complete ? (
            <>
              <CheckCircle2 size={16} />
              Review Complete
            </>
          ) : (
            <>
              <Circle size={16} />
              Mark Reviewed
            </>
          )}
        </button>
      </div>
    </section>
  )
}
