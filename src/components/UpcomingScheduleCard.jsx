import React from 'react'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { scheduleEvents } from '../data/scheduleData'

export default function UpcomingScheduleCard({ onViewCalendar }) {
  return (
    <section className="dashboardCard upcomingSchedule">
      <div className="cardHeaderRow">
        <div className="cardLabel">UPCOMING SCHEDULE</div>
        <CalendarDays size={19} />
      </div>
      <p className="scheduleConnection">
        Upcoming work helps shape your recommended preparation.
      </p>
      <div className="schedulePreviewList">
        {scheduleEvents.slice(0, 2).map((event) => (
          <div className="schedulePreviewItem" key={event.id}>
            <div>
              <strong>{event.dayLabel}</strong>
              <span>{event.time}</span>
            </div>
            <div>
              <strong>{event.title}</strong>
              <span>{event.procedure}</span>
            </div>
            <span className="scheduleTag">{event.type}</span>
          </div>
        ))}
      </div>
      <button
        className="secondaryDashboardButton"
        type="button"
        onClick={onViewCalendar}
      >
        View Calendar <ArrowRight size={17} />
      </button>
    </section>
  )
}
