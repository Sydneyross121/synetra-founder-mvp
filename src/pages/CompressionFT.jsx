import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  ArrowLeft,
  Brain,
  Wrench,
  Bone,
  ShieldAlert,
  Activity,
} from 'lucide-react'

import Sidebar from '../components/Sidebar'
import AccessibleModal from '../components/AccessibleModal'
import ComingSoonButton from '../components/ComingSoonButton'
import ProgressRing from '../components/ProgressRing'
import LearningReadinessExplanation from '../components/LearningReadinessExplanation'
import ModuleResources from '../components/ModuleResources'
import {
  LearningReviewCard,
  PanelScore,
  ScoreItem,
} from '../components/learning/CompetencyDisplay'
import { useCompetency } from '../context/CompetencyContext'
import { useModuleResources } from '../hooks/useModuleResources'
import {
  compressionQuestions as questions,
  compressionResources,
  compressionSections,
  procedureSteps,
} from '../data/demoData'

import '../styles/CompressionFT.css'

const iconMap = {
  bone: Bone,
  activity: Activity,
  wrench: Wrench,
  brain: Brain,
  shield: ShieldAlert,
}
const sections = compressionSections.map((section) => ({
  ...section,
  icon: iconMap[section.icon],
}))

export default function CompressionFT() {
  const navigate = useNavigate()

  const {
    scores,
    overall,
    completedActivities,
    completeActivity,
    caseProgress,
    demoResetVersion,
  } = useCompetency()

  const [answers, setAnswers] = useState({})
  const [activeTab, setActiveTab] = useState('overview')
  const [uploadsOpen, setUploadsOpen] = useState(false)
  const resourceLayer = useModuleResources()

  useEffect(() => {
    setAnswers({})
    setActiveTab('overview')
    setUploadsOpen(false)
  }, [demoResetVersion])
  const anatomySection = sections.find(
    (section) => section.id === 'anatomy-review',
  )

  const procedureSection = sections.find(
    (section) => section.id === 'procedure-review',
  )

  const instrumentationSection = sections.find(
    (section) => section.id === 'instrumentation-review',
  )

  const deviceSection = sections.find(
    (section) => section.id === 'device-review',
  )

  const complicationsSection = sections.find(
    (section) => section.id === 'complications-review',
  )

  function answerQuestion(question, answerIndex) {
    if (answers[question.id] !== undefined) return

    setAnswers((current) => ({
      ...current,
      [question.id]: answerIndex,
    }))

    if (answerIndex === question.correct) {
      completeActivity(question.id, question.category, 3)
    }
  }

  return (
    <div className="compressionPage">
      <Sidebar />

      <main className="compressionMain">
        <button
          className="backButton"
          onClick={() => navigate('/library/foot-ankle')}
        >
          <ArrowLeft size={17} />
          Foot & Ankle
        </button>

        <header className="compressionHeader">
          <div>
            <span className="caseEyebrow">FOOT & ANKLE · LEARNING CASE</span>

            <h1>Compression FT Screw System</h1>

            <p>
              Build competency through focused review, interactive learning, and
              knowledge checks.
            </p>
          </div>

          <div className="liveCompetency">
            <span>LIVE COMPETENCY</span>

            <strong>{overall}%</strong>

            <small>Updates as you complete this case</small>
            <LearningReadinessExplanation score={overall} />
          </div>
        </header>

        <section className="caseCompetencyStrip">
          <ScoreItem label="Anatomy" value={scores.anatomy} />

          <ScoreItem label="Procedure" value={scores.procedure} />

          <ScoreItem label="Instrumentation" value={scores.instrumentation} />

          <ScoreItem label="Device Knowledge" value={scores.deviceKnowledge} />

          <ScoreItem label="Complications" value={scores.complications} />
        </section>
        <nav className="caseTabs">
          {[
            ['overview', 'Overview'],
            ['anatomy', 'Anatomy'],
            ['instrumentation', 'Instrumentation'],
            ['procedure', 'Procedure'],
            ['complications', 'Complications'],
            ['expert', 'Expert Advice'],
            ['knowledge', 'Knowledge Check'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`caseTab ${activeTab === id ? 'active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="caseLayout">
          <div className="learningColumn">
            {/* =========================
      OVERVIEW
  ========================== */}

            {activeTab === 'overview' && (
              <div className="tabContent">
                <div className="overviewSummaryCard">
                  <span className="caseEyebrow">CASE OVERVIEW</span>

                  <h2>Compression FT Screw System</h2>

                  <p>
                    Build familiarity with the device, intended clinical
                    context, key design principles, and the areas you need to
                    understand before supporting a case.
                  </p>
                </div>

                <div className="learningGoalCard">
                  <div className="learningGoalContent">
                    <span className="caseEyebrow">TODAY'S LEARNING GOAL</span>

                    <h3>
                      Prepare confidently for tomorrow&apos;s Foot & Ankle case.
                    </h3>

                    <p>
                      Review the anatomy, procedure workflow, instrumentation,
                      device design, and common pitfalls. Your competency score
                      updates as you work through each section.
                    </p>
                  </div>

                  <div className="learningGoalScore">
                    <strong>{overall}%</strong>
                    <span>Current Competency</span>
                  </div>
                </div>

                <LearningReviewCard
                  section={deviceSection}
                  complete={completedActivities[deviceSection.id]}
                  onComplete={() =>
                    completeActivity(
                      deviceSection.id,
                      deviceSection.category,
                      deviceSection.points,
                    )
                  }
                />
                <ModuleResources
                  category="device_knowledge"
                  {...resourceLayer}
                />
              </div>
            )}

            {/* =========================
      ANATOMY
  ========================== */}

            {activeTab === 'anatomy' && (
              <div className="tabContent">
                <div className="caseSectionHeading">
                  <span className="caseEyebrow">ANATOMY</span>

                  <h2>Understand the relevant structures.</h2>

                  <p>
                    Review the anatomical landmarks that provide context for
                    fixation and case preparation.
                  </p>
                </div>

                <LearningReviewCard
                  section={anatomySection}
                  complete={completedActivities[anatomySection.id]}
                  onComplete={() =>
                    completeActivity(
                      anatomySection.id,
                      anatomySection.category,
                      anatomySection.points,
                    )
                  }
                />
                <section className="anatomyResources">
                  <div className="anatomyResourcesHeader">
                    <div>
                      <span className="caseEyebrow">
                        ANATOMY FROM CASE RESOURCES
                      </span>

                      <h3>Visualize the anatomy relevant to this case.</h3>

                      <p>
                        Synetra surfaces visual resources already connected to
                        the Compression FT Screw case and organizes them
                        alongside the concepts you are reviewing.
                      </p>
                    </div>
                  </div>

                  <div className="anatomyVisualGrid">
                    <article className="anatomyVisualCard">
                      <div className="anatomyImagePlaceholder">
                        <span>Relevant Anatomy Image</span>
                      </div>

                      <div className="anatomyVisualContent">
                        <span className="resourceSource">
                          FROM CASE RESOURCE
                        </span>

                        <h4>Foot & Ankle Anatomy</h4>

                        <p>
                          Review the osseous structures and anatomical
                          relationships relevant to fixation planning.
                        </p>

                        <small>Compression FT Surgical Technique.pdf</small>
                      </div>
                    </article>

                    <article className="anatomyVisualCard">
                      <div className="anatomyImagePlaceholder caseImagePlaceholder">
                        <span>Uploaded Case Image</span>
                      </div>

                      <div className="anatomyVisualContent">
                        <span className="resourceSource">
                          UPLOADED CASE IMAGE
                        </span>

                        <h4>Pre-op Planning Image</h4>

                        <p>
                          Connect anatomical landmarks with the imaging and
                          preparation materials associated with this case.
                        </p>

                        <small>Pre-op Planning Image</small>
                      </div>
                    </article>
                  </div>

                  <div className="keyStructuresCard">
                    <div>
                      <span className="caseEyebrow">KEY STRUCTURES</span>

                      <h3>Structures to recognize</h3>
                    </div>

                    <div className="structureChips">
                      <span>Talus</span>
                      <span>Calcaneus</span>
                      <span>Navicular</span>
                      <span>Cuboid</span>
                      <span>Cuneiforms</span>
                      <span>Metatarsals</span>
                    </div>

                    <div className="clinicalRelevance">
                      <strong>Why this matters</strong>

                      <p>
                        Review anatomical relationships that influence
                        trajectory planning, fixation, and imaging confirmation.
                      </p>
                    </div>

                    <ComingSoonButton className="askAnatomyCoachButton">
                      Ask Personal Coach about this anatomy →
                    </ComingSoonButton>
                  </div>
                  <ModuleResources category="anatomy" {...resourceLayer} />
                </section>
              </div>
            )}

            {/* =========================
      INSTRUMENTATION
  ========================== */}

            {activeTab === 'instrumentation' && (
              <div className="tabContent">
                <div className="caseSectionHeading">
                  <span className="caseEyebrow">INSTRUMENTATION</span>

                  <h2>Know what needs to be ready.</h2>

                  <p>
                    Review the instruments involved in guidewire placement,
                    measurement, drilling, preparation, and final screw
                    insertion.
                  </p>
                </div>

                <LearningReviewCard
                  section={instrumentationSection}
                  complete={completedActivities[instrumentationSection.id]}
                  onComplete={() =>
                    completeActivity(
                      instrumentationSection.id,
                      instrumentationSection.category,
                      instrumentationSection.points,
                    )
                  }
                />

                <div className="instrumentList">
                  <div>
                    <strong>Guidewire</strong>
                    <span>Trajectory control</span>
                  </div>

                  <div>
                    <strong>Depth Device</strong>
                    <span>Screw sizing</span>
                  </div>

                  <div>
                    <strong>Cannulated Drill</strong>
                    <span>Guided bone preparation</span>
                  </div>

                  <div>
                    <strong>Profile Drill</strong>
                    <span>Entry-site preparation</span>
                  </div>

                  <div>
                    <strong>T15 Driver</strong>
                    <span>5.0 mm system</span>
                  </div>

                  <div>
                    <strong>T25 Driver</strong>
                    <span>7.0 mm system</span>
                  </div>
                </div>
                <ModuleResources
                  category="instrumentation"
                  {...resourceLayer}
                />
              </div>
            )}

            {/* =========================
      PROCEDURE
  ========================== */}

            {activeTab === 'procedure' && (
              <div className="tabContent">
                <div className="caseSectionHeading">
                  <span className="caseEyebrow">PROCEDURE</span>

                  <h2>Follow the procedural workflow.</h2>

                  <p>
                    Understand how the case progresses from initial trajectory
                    planning through final imaging.
                  </p>
                </div>

                <LearningReviewCard
                  section={procedureSection}
                  complete={completedActivities[procedureSection.id]}
                  onComplete={() =>
                    completeActivity(
                      procedureSection.id,
                      procedureSection.category,
                      procedureSection.points,
                    )
                  }
                />

                <div className="procedureSteps">
                  {procedureSteps.map((step, index) => (
                    <div className="procedureStep" key={step}>
                      <span>{index + 1}</span>

                      <p>{step}</p>
                    </div>
                  ))}
                </div>
                <ModuleResources category="procedure" {...resourceLayer} />
              </div>
            )}

            {/* =========================
      COMPLICATIONS
  ========================== */}

            {activeTab === 'complications' && (
              <div className="tabContent">
                <div className="caseSectionHeading">
                  <span className="caseEyebrow">PITFALLS & COMPLICATIONS</span>

                  <h2>Recognize potential issues.</h2>

                  <p>
                    Build awareness of problems that may arise during
                    preparation or insertion and understand when further review
                    is needed.
                  </p>
                </div>

                <LearningReviewCard
                  section={complicationsSection}
                  complete={completedActivities[complicationsSection.id]}
                  onComplete={() =>
                    completeActivity(
                      complicationsSection.id,
                      complicationsSection.category,
                      complicationsSection.points,
                    )
                  }
                />

                <div className="pitfallGrid">
                  <div>
                    <strong>Fragment Distraction</strong>
                    <span>Review preparation of the complete screw path.</span>
                  </div>

                  <div>
                    <strong>Insertion Resistance</strong>
                    <span>
                      Stop and evaluate the prepared path before continuing.
                    </span>
                  </div>

                  <div>
                    <strong>Hardware Prominence</strong>
                    <span>
                      Review intended headless positioning and entry
                      preparation.
                    </span>
                  </div>

                  <div>
                    <strong>Trajectory Error</strong>
                    <span>
                      Confirm guidewire position and imaging before drilling.
                    </span>
                  </div>
                </div>
                <ModuleResources category="complications" {...resourceLayer} />
              </div>
            )}

            {/* =========================
      EXPERT ADVICE
  ========================== */}

            {activeTab === 'expert' && (
              <div className="tabContent">
                <div className="caseSectionHeading">
                  <span className="caseEyebrow">EXPERT ADVICE</span>

                  <h2>Learn from expert experience.</h2>

                  <p>
                    Educational guidance contributed through an Expert Learning
                    Profile.
                  </p>
                </div>

                <section className="moduleExpertAdvice">
                  <div className="moduleExpertAvatar">MS</div>

                  <div className="moduleExpertContent">
                    <span>DR. MICHAEL SMITH</span>

                    <h3>Foot & Ankle Expert Learning Profile</h3>

                    <blockquote>
                      “When placing the Compression FT Screw, I always confirm
                      guidewire trajectory in two planes before drilling.”
                    </blockquote>

                    <p>
                      This advice is presented from educational content
                      contributed to Dr. Smith's Expert Learning Profile.
                    </p>
                  </div>
                </section>

                <div className="expertTopics">
                  <div>
                    <strong>Case Preparation</strong>
                    <span>
                      Review trajectory and instrumentation before entering the
                      OR.
                    </span>
                  </div>

                  <div>
                    <strong>Common Teaching Focus</strong>
                    <span>
                      Pay close attention to guidewire positioning and
                      screw-path preparation.
                    </span>
                  </div>

                  <div>
                    <strong>Personal Coach</strong>
                    <span>
                      Use Personal Coach to test your understanding of this
                      advice.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* =========================
      KNOWLEDGE CHECK
  ========================== */}

            {activeTab === 'knowledge' && (
              <section className="knowledgeCheck tabContent">
                <span className="caseEyebrow">KNOWLEDGE CHECK</span>

                <h2>Test your understanding.</h2>

                <p className="knowledgeIntro">
                  Correct answers improve the associated competency. Missed
                  questions help determine Suggested Review.
                </p>

                {questions.map((question, index) => {
                  const selected = answers[question.id]

                  const answered = selected !== undefined

                  return (
                    <div className="questionCard" key={question.id}>
                      <span className="questionNumber">
                        QUESTION {index + 1}
                      </span>

                      <h3>{question.question}</h3>

                      <div className="answerList">
                        {question.answers.map((answer, answerIndex) => {
                          let className = 'answerButton'

                          if (answered) {
                            if (answerIndex === question.correct) {
                              className += ' correctAnswer'
                            } else if (answerIndex === selected) {
                              className += ' wrongAnswer'
                            }
                          }

                          return (
                            <button
                              key={answer}
                              className={className}
                              disabled={answered}
                              onClick={() =>
                                answerQuestion(question, answerIndex)
                              }
                            >
                              {answer}
                            </button>
                          )
                        })}
                      </div>

                      {answered && (
                        <div className="answerFeedback">
                          {selected === question.correct
                            ? 'Correct — competency increased.'
                            : 'Suggested Review has identified this topic for additional review.'}
                        </div>
                      )}
                    </div>
                  )
                })}
              </section>
            )}
          </div>

          <aside className="caseProgressPanel">
            <span className="caseEyebrow">YOUR PROGRESS</span>

            <ProgressRing className="caseOverallRing" progress={caseProgress}>
              <div>
                <strong>{caseProgress}%</strong>

                <span>Learning path</span>
              </div>
            </ProgressRing>

            <div className="progressPanelScores">
              <PanelScore label="Anatomy" value={scores.anatomy} />

              <PanelScore label="Procedure" value={scores.procedure} />

              <PanelScore
                label="Instrumentation"
                value={scores.instrumentation}
              />

              <PanelScore
                label="Device Knowledge"
                value={scores.deviceKnowledge}
              />

              <PanelScore label="Complications" value={scores.complications} />
            </div>

            <button
              className="dashboardReturnButton"
              onClick={() => navigate('/dashboard')}
            >
              View Updated Dashboard
            </button>
            <button
              className="dashboardReturnButton coachPathButton"
              type="button"
              onClick={() => navigate('/personal-coach')}
            >
              Ask Personal Coach
            </button>
          </aside>
        </div>
        <section className="caseFileCard">
          <div className="caseFileHeader">
            <div>
              <span className="caseEyebrow">CASE FILE</span>
              <h2>Uploads & Notes</h2>
              <p>
                Access resources that have been added specifically to this
                Compression FT Screw case.
              </p>
            </div>

            <button
              className="viewUploadsButton"
              type="button"
              onClick={() => setUploadsOpen(true)}
            >
              View Uploads
            </button>
          </div>

          <div className="caseFilePreview">
            {compressionResources.map((resource) => (
              <div className="caseFileItem" key={resource.id}>
                <strong>{resource.name}</strong>
                <span>{resource.type}</span>
              </div>
            ))}
          </div>
        </section>

        {uploadsOpen && (
          <AccessibleModal
            title="Compression FT Resources"
            eyebrow="CASE FILE"
            description="These are demo resource records. Private file storage and downloads begin in Phase 2."
            onClose={() => setUploadsOpen(false)}
            className="caseResourcesModal"
          >
            <div className="caseFilePreview modalResourceList">
              {compressionResources.map((resource) => (
                <div className="caseFileItem" key={resource.id}>
                  <div>
                    <strong>{resource.name}</strong>
                    <span>{resource.type}</span>
                  </div>
                  <span className="demoResourceStatus">{resource.status}</span>
                </div>
              ))}
            </div>
            <div className="uploadSourceNote">
              No file content is stored in Phase 1. These records are clearly
              separated from approved clinical guidance.
            </div>
          </AccessibleModal>
        )}
      </main>
    </div>
  )
}
