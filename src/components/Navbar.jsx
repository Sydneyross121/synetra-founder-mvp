import React from 'react'

export default function Navbar() {
  return (
    <nav className="navbar">
      <a className="brand" href="/">
        Synetra
      </a>

      <div className="navLinks">
        <a href="#features">Features</a>
        <a href="#solutions">Solutions</a>
        <a href="#about">About</a>
      </div>

      <button className="loginButton" type="button">
        Log In
      </button>
    </nav>
  )
}
