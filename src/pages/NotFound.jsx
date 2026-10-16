import React from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import '../styles/Dashboard.css'

export default function NotFound() {
  return (
    <div className="dashboardPage">
      <Sidebar />
      <main className="dashboardMain">
        <section className="dashboardCard notFoundCard">
          <div className="cardLabel">404 · PAGE NOT FOUND</div>
          <h1>That Synetra page is not available.</h1>
          <p>
            The link may be outdated, or this product area may still be in
            development.
          </p>
          <Link className="primaryDashboardButton" to="/dashboard">
            Return to Dashboard
          </Link>
        </section>
      </main>
    </div>
  )
}
