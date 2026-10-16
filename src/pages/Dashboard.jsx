import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCompetency } from '../context/CompetencyContext'
import {
  Flame,
  Clock3,
  CalendarDays,
  ArrowRight,
  Sparkles,
  MessageCircle,
} from 'lucide-react'

import Sidebar from '../components/Sidebar'
import ComingSoonButton from '../components/ComingSoonButton'
import ProgressRing from '../components/ProgressRing'
import UpcomingScheduleCard from '../components/UpcomingScheduleCard'
import LearningReadinessExplanation from '../components/LearningReadinessExplanation'
import { dashboardDemo } from '../data/demoData'
import '../styles/Dashboard.css'

export default function Dashboard() {
  const { scores, overall, caseProgress } = useCompetency()
  const navigate = useNavigate()
  return (
    <div className="dashboardPage">
      <Sidebar />

      <main className="dashboardMain">
        <header className="dashboardHeader">
          <div>
            <h1>Good morning, {dashboardDemo.userName}</h1>
            <p>Build competence today. Perform with confidence tomorrow.</p>
          </div>

          <div className="streakCard">
            <Flame size={23} />
            <div>
              <strong>{dashboardDemo.streakDays}</strong>
              <span>Day Streak</span>
            </div>
          </div>
        </header>

        <div className="dashboardGrid">
          {/* TODAY'S FOCUS */}

          <section className="todaysFocus">
            <div className="sectionEyebrow">TODAY&apos;S FOCUS</div>

            <p className="focusReason">{dashboardDemo.focus.reason}</p>

            <div className="focusHeadingRow">
              <div>
                <h2>{dashboardDemo.focus.title}</h2>
                <span>{dashboardDemo.focus.region}</span>
              </div>

              <ProgressRing className="focusProgress" progress={caseProgress}>
                {caseProgress}%
              </ProgressRing>
            </div>

            <div className="focusDetails">
              <div className="focusDetail">
                <Clock3 size={20} />
                <div>
                  <span>Estimated Time</span>
                  <strong>{dashboardDemo.focus.estimatedMinutes} min</strong>
                </div>
              </div>

              <div className="focusDetail">
                <Sparkles size={20} />
                <div>
                  <span>Suggested Review</span>
                  <strong>{dashboardDemo.focus.suggestedReview}</strong>
                </div>
              </div>

              <div className="focusDetail">
                <CalendarDays size={20} />
                <div>
                  <span>Upcoming Case</span>
                  <strong>{dashboardDemo.focus.caseTime}</strong>
                </div>
              </div>
            </div>

            <button
              className="primaryDashboardButton"
              type="button"
              onClick={() => navigate(dashboardDemo.focus.route)}
            >
              Start Today's Focus
              <ArrowRight size={18} />
            </button>
          </section>

          {/* EXPERT ADVICE */}

          <section className="dashboardCard expertAdvice">
            <div className="cardLabel">EXPERT ADVICE</div>

            <blockquote>“{dashboardDemo.expert.advice}”</blockquote>

            <div className="expertIdentity">
              <div className="expertAvatar">MS</div>

              <div>
                <strong>{dashboardDemo.expert.name}</strong>
                <span>{dashboardDemo.expert.specialty}</span>
              </div>
            </div>
          </section>

          <UpcomingScheduleCard onViewCalendar={() => navigate('/calendar')} />
          {/* PERSONAL COACH */}

          <section className="dashboardCard personalCoach">
            <div className="cardLabel">PERSONAL COACH</div>

            <div className="coachExpert">
              <div className="coachIcon">
                <MessageCircle size={22} />
              </div>

              <div>
                <span>Your Learning Companion</span>
                <strong>Personal Coach</strong>
              </div>
            </div>

            <p>
              Ask questions, review tomorrow's case, test your understanding, or
              get a recommended next step.
            </p>

            <div className="coachSource">
              <span>Using expertise from </span>
              <strong>Dr. Michael Smith</strong>
            </div>

            <button
              className="coachButton"
              type="button"
              onClick={() => navigate('/personal-coach')}
            >
              Ask Personal Coach
              <ArrowRight size={17} />
            </button>
          </section>
          {/* BOTTOM DASHBOARD SECTION */}

          <div className="dashboardBottom">
            {/* COMPETENCY SNAPSHOT */}

            <section className="dashboardCard competencySnapshot">
              <div className="cardHeaderRow">
                <div className="cardLabel">COMPETENCY SNAPSHOT</div>

                <LearningReadinessExplanation score={overall} />
              </div>

              <div className="competencyContent">
                <div
                  className="competencyScoreRing"
                  style={{ '--progress': `${overall}%` }}
                >
                  <div>
                    <strong>{overall}%</strong>
                    <span>Foot & Ankle</span>
                  </div>
                </div>

                <div className="competencyBars">
                  <CompetencyBar
                    label="Anatomy"
                    value={scores.anatomy}
                    tone="green"
                  />

                  <CompetencyBar
                    label="Procedure"
                    value={scores.procedure}
                    tone="green"
                  />

                  <CompetencyBar
                    label="Instrumentation"
                    value={scores.instrumentation}
                    tone="orange"
                  />

                  <CompetencyBar
                    label="Device Knowledge"
                    value={scores.deviceKnowledge}
                    tone="purple"
                  />

                  <CompetencyBar
                    label="Complications"
                    value={scores.complications}
                    tone="blue"
                  />
                </div>
              </div>
            </section>

            {/* WEEKLY WINS */}

            <section className="dashboardCard weeklyWins">
              <div className="cardLabel">WEEKLY WINS</div>

              <div className="winList">
                <div className="winItem">
                  <span>🔥</span>
                  <p>
                    Maintained a{' '}
                    <strong>
                      {dashboardDemo.streakDays}-Day Learning Streak
                    </strong>
                  </p>
                </div>

                <div className="winItem">
                  <span>⭐</span>
                  <p>
                    Current Foot &amp; Ankle competency is{' '}
                    <strong>{overall}%</strong>
                  </p>
                </div>

                <div className="winItem">
                  <span>🏅</span>
                  <p>
                    Compression FT learning path is{' '}
                    <strong>{caseProgress}% complete</strong>
                  </p>
                </div>

                <div className="winItem">
                  <span>🏆</span>
                  <p>
                    Earned <strong>Foot & Ankle Specialist</strong>
                  </p>
                </div>

                <div className="winItem">
                  <span>💬</span>
                  <p>
                    Asked <strong>8 Personal Coach questions</strong>
                  </p>
                </div>
              </div>
            </section>

            {/* TEAM RECOGNITION */}

            <section className="dashboardCard teamRecognition">
              <div className="cardHeaderRow">
                <div className="cardLabel">TEAM RECOGNITION</div>

                <ComingSoonButton className="textButton">
                  View All
                </ComingSoonButton>
              </div>

              <div className="recognitionList">
                <div className="recognitionItem">
                  <span>🏅</span>
                  <p>
                    <strong>Sydney</strong> reached
                    <strong> 100% Competency</strong> in Arthroplasty. Way to
                    go!
                  </p>
                </div>

                <div className="recognitionItem">
                  <span>🔥</span>
                  <p>
                    <strong>Andrew</strong> completed a
                    <strong> 30-Day Learning Streak.</strong>
                  </p>
                </div>

                <div className="recognitionItem">
                  <span>⭐</span>
                  <p>
                    <strong>Alex</strong> completed every
                    <strong> Today's Focus</strong> this week.
                  </p>
                </div>

                <div className="recognitionItem">
                  <span>📈</span>
                  <p>
                    <strong>Trevor</strong> improved Foot & Ankle competency by
                    <strong> 18%.</strong>
                  </p>
                </div>

                <div className="recognitionItem">
                  <span>🎯</span>
                  <p>
                    <strong>Reagan</strong> completed the Compression FT Screw
                    Learning Path.
                  </p>
                </div>

                <div className="recognitionItem">
                  <span>🏆</span>
                  <p>
                    <strong>Travis</strong> achieved
                    <strong> 95% completion</strong> in Trauma.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
function CompetencyBar({ label, value, tone }) {
  return (
    <div className="competencyBarRow">
      <span className="competencyLabel">{label}</span>

      <div className="competencyTrack">
        <div
          className={`competencyFill ${tone}`}
          style={{ width: `${value}%` }}
        />
      </div>

      <strong>{value}%</strong>
    </div>
  )
}
