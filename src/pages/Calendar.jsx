import React, { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { readinessStatus } from '../lib/readiness'
import { scheduleDevelopmentNote, scheduleEvents } from '../data/scheduleData'
import '../styles/Schedule.css'

export default function Calendar() {
  const navigate = useNavigate()
  const [selectedId, setSelectedId] = useState(scheduleEvents[0].id)
  const selected = scheduleEvents.find((event) => event.id === selectedId)

  return (
    <div className="dashboardPage schedulePage">
      <Sidebar />
      <main className="dashboardMain scheduleMain">
        <button
          className="backButton"
          type="button"
          onClick={() => navigate('/dashboard')}
        >
          <ArrowLeft size={17} /> Dashboard
        </button>
        <header className="scheduleHeader">
          <div>
            <span className="sectionEyebrow">UPCOMING SCHEDULE</span>
            <h1>Preparation starts with what’s ahead.</h1>
            <p>
              Cases, labs, and learning milestones can inform Today’s Focus and
              Suggested Review.
            </p>
          </div>
          <div className="scheduleWeek">
            <CalendarDays size={20} />
            <span>Sep 21–27</span>
          </div>
        </header>

        <div className="scheduleInsight">
          <Sparkles size={19} />
          <p>
            <strong>Today’s Focus connection:</strong> Tomorrow’s Compression FT
            case is why guidewire placement and instrumentation are recommended
            now.
          </p>
        </div>

        <div className="scheduleLayout">
          <section className="agendaPanel" aria-label="Upcoming agenda">
            <div className="agendaPanelHeader">
              <span>AGENDA</span>
              <small>{scheduleDevelopmentNote}</small>
            </div>
            {scheduleEvents.map((event) => (
              <button
                type="button"
                key={event.id}
                className={`agendaEvent ${selectedId === event.id ? 'selected' : ''}`}
                onClick={() => setSelectedId(event.id)}
                aria-pressed={selectedId === event.id}
              >
                <div className="agendaTime">
                  <strong>{event.dayLabel}</strong>
                  <span>{event.time}</span>
                </div>
                <div className="agendaContent">
                  <span className="eventType">{event.type}</span>
                  <h2>{event.title}</h2>
                  <p>{event.procedure}</p>
                  <span>
                    <MapPin size={13} />
                    {event.location}
                  </span>
                </div>
                <span
                  className={`readinessBadge status-${readinessStatus(event.readiness).toLowerCase().replaceAll(' ', '-')}`}
                >
                  {event.readiness}% · {readinessStatus(event.readiness)}
                </span>
              </button>
            ))}
          </section>

          <aside className="eventDetail" aria-live="polite">
            <span className="sectionEyebrow">EVENT DETAILS</span>
            <div className="eventDetailDate">
              <strong>{selected.dateLabel}</strong>
              <span>{selected.time}</span>
            </div>
            <h2>{selected.title}</h2>
            <p>{selected.procedure}</p>
            <dl>
              <div>
                <dt>Type</dt>
                <dd>{selected.type}</dd>
              </div>
              {selected.expert && (
                <div>
                  <dt>Expert / Surgeon</dt>
                  <dd>{selected.expert}</dd>
                </div>
              )}
              <div>
                <dt>Location</dt>
                <dd>{selected.location}</dd>
              </div>
              <div>
                <dt>Learning Readiness</dt>
                <dd>
                  {selected.readiness}% · {readinessStatus(selected.readiness)}
                </dd>
              </div>
            </dl>
            <div className="eventTags">
              {selected.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {selected.route ? (
              <button
                className="primaryDashboardButton"
                type="button"
                onClick={() => navigate(selected.route)}
              >
                {selected.action} <ArrowRight size={17} />
              </button>
            ) : (
              <p className="eventPreparationNote">
                Preparation materials for this event will appear in Today’s
                Focus when relevant.
              </p>
            )}
          </aside>
        </div>
      </main>
    </div>
  )
}
