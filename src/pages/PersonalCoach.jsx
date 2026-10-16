import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import LearningReadinessExplanation from '../components/LearningReadinessExplanation'
import { useCompetency } from '../context/CompetencyContext'
import { coachDisclaimer, coachPrompts } from '../data/personalCoachData'
import { readinessStatus } from '../lib/readiness'
import '../styles/PersonalCoach.css'

export default function PersonalCoach() {
  const navigate = useNavigate()
  const { overall, caseProgress } = useCompetency()
  const [active, setActive] = useState(null)
  const [followUp, setFollowUp] = useState(false)

  function choosePrompt(prompt) {
    setActive(prompt)
    setFollowUp(false)
  }

  return (
    <div className="dashboardPage coachPage">
      <Sidebar />
      <main className="dashboardMain coachMain">
        <button
          className="backButton"
          type="button"
          onClick={() => navigate('/dashboard')}
        >
          <ArrowLeft size={17} /> Dashboard
        </button>
        <header className="coachPageHeader">
          <div>
            <span className="sectionEyebrow">PERSONAL COACH</span>
            <h1>Prepare with focused guidance.</h1>
            <p>
              Explore your Suggested Review, tomorrow’s fictional case, and
              approved educational context.
            </p>
          </div>
          <div className="coachReadiness">
            <span>LEARNING READINESS</span>
            <strong>
              {overall}% · {readinessStatus(overall)}
            </strong>
            <small>{caseProgress}% of this learning path completed</small>
            <LearningReadinessExplanation score={overall} />
          </div>
        </header>

        <div className="coachWorkspace">
          <section className="coachConversation" aria-live="polite">
            <div className="coachWelcome">
              <div className="coachAvatar">
                <MessageCircle size={24} />
              </div>
              <div>
                <span>PERSONAL COACH</span>
                <h2>What would you like to prepare?</h2>
                <p>
                  I can help you work through approved Compression FT
                  educational content and your current learning context.
                </p>
              </div>
            </div>
            {!active ? (
              <div className="coachEmptyState">
                <ShieldCheck size={22} />
                <p>Choose a suggested action to begin.</p>
              </div>
            ) : (
              <div className="coachExchange">
                <div className="learnerMessage">{active.label}</div>
                <article className="coachResponse">
                  <span>PERSONAL COACH</span>
                  <h3>{active.responseTitle}</h3>
                  <p>{active.response}</p>
                  <div className="coachSourceLabel">
                    Source / context: {active.source}
                  </div>
                </article>
                {active.followUp && !followUp && (
                  <button
                    className="coachFollowUp"
                    type="button"
                    onClick={() =>
                      active.followUp.route
                        ? navigate(active.followUp.route)
                        : setFollowUp(true)
                    }
                  >
                    {active.followUp.label}
                    <ArrowRight size={16} />
                  </button>
                )}
                {followUp && (
                  <article className="coachResponse followUpResponse">
                    <span>FOLLOW-UP</span>
                    <p>{active.followUp.response}</p>
                  </article>
                )}
              </div>
            )}
          </section>

          <aside className="coachPrompts">
            <span className="sectionEyebrow">SUGGESTED ACTIONS</span>
            {coachPrompts.map((prompt) => (
              <button
                type="button"
                className={active?.id === prompt.id ? 'active' : ''}
                key={prompt.id}
                onClick={() => choosePrompt(prompt)}
              >
                {prompt.label}
                <ArrowRight size={15} />
              </button>
            ))}
            <p className="coachDisclaimer">{coachDisclaimer}</p>
          </aside>
        </div>
      </main>
    </div>
  )
}
