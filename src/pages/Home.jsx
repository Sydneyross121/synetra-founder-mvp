import React from 'react'
import Navbar from '../components/Navbar'
import '../styles/Home.css'

export default function Home() {
  return (
    <main className="homePage">
      <Navbar />

      <section className="hero">
        <div className="heroContent">
          <h1>
            Building Competence.
            <span>Inspiring Confidence.</span>
          </h1>

          <p className="heroDescription">
            Bridging the gap between information and the individual through
            intelligent, personalized learning. Empowering professionals to
            perform with confidence.
          </p>

          <div className="heroButtons">
            <button className="primaryButton" type="button">
              Request Demo
            </button>

            <button className="secondaryButton" type="button">
              Explore Platform
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
