import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock3, BookOpen, Upload } from 'lucide-react'

import Sidebar from '../components/Sidebar'
import ComingSoonButton from '../components/ComingSoonButton'
import { useCompetency } from '../context/CompetencyContext'
import { futureProcedures } from '../data/demoData'
import '../styles/FootAnkle.css'

export default function FootAnkle() {
  const navigate = useNavigate()
  const { overall, caseProgress } = useCompetency()

  return (
    <div className="footAnklePage">
      <Sidebar />

      <main className="footAnkleMain">
        <button
          className="backButton"
          type="button"
          onClick={() => navigate('/library')}
        >
          <ArrowLeft size={17} />
          Back to Library
        </button>

        <header className="footAnkleHeader">
          <div>
            <span className="pageEyebrow">KNOWLEDGE LIBRARY</span>

            <h1>Foot & Ankle</h1>

            <p>
              Explore procedures, devices, anatomy, expert knowledge, and
              resources related to Foot & Ankle.
            </p>
          </div>

          <ComingSoonButton className="uploadKnowledgeButton">
            <Upload size={18} />
            Upload Knowledge
          </ComingSoonButton>
        </header>

        <section className="footAnkleStats">
          <div>
            <strong>{overall}%</strong>
            <span>Current Competency</span>
          </div>

          <div>
            <strong>6</strong>
            <span>Procedures</span>
          </div>

          <div>
            <strong>18</strong>
            <span>Resources</span>
          </div>

          <div>
            <strong>4</strong>
            <span>Expert Profiles</span>
          </div>
        </section>

        <section className="procedureSection">
          <div className="procedureSectionHeader">
            <div>
              <span className="pageEyebrow">PROCEDURES</span>

              <h2>Continue building your expertise.</h2>
            </div>
          </div>

          <div className="procedureGrid">
            <button
              className="procedureCard featuredProcedure"
              type="button"
              onClick={() => navigate('/library/foot-ankle/compression-ft')}
            >
              <div className="procedureTop">
                <div className="procedureIcon">
                  <BookOpen size={23} />
                </div>

                <span className="activeProcedureBadge">Today's Focus</span>
              </div>

              <h3>Compression FT Screw</h3>

              <p>
                Headless compression screw principles, anatomy, instrumentation,
                procedural workflow, and complications.
              </p>

              <div className="procedureMeta">
                <span>
                  <Clock3 size={14} />
                  14 min review
                </span>

                <strong>{caseProgress}%</strong>
              </div>

              <div className="procedureProgress">
                <div style={{ width: `${caseProgress}%` }} />
              </div>

              <div className="procedureFooter">
                Continue Learning
                <ArrowRight size={18} />
              </div>
            </button>

            {futureProcedures.map((procedure) => (
              <ComingSoonButton className="procedureCard" key={procedure}>
                <div className="procedureIcon">
                  <BookOpen size={21} />
                </div>

                <h3>{procedure}</h3>

                <p>
                  Procedure content will be added in a future Synetra learning
                  module.
                </p>

                <div className="procedureFooter muted">
                  Explore Procedure
                  <ArrowRight size={17} />
                </div>
              </ComingSoonButton>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
