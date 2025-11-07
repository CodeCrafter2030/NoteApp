import React from 'react'
import { Link } from 'react-router-dom'
import '../components/NavHome.css'

function NavHome() {
  return (
    <div>
      <div class="container">
    <div class="content">

      {/* <!-- Header Section --> */}
      <div class="header">
        <div class="icon-bg">
          {/* <!-- Sparkles Icon --> */}
          <svg xmlns="http://www.w3.org/2000/svg" class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12l5 5L20 7" />
          </svg>
        </div>

        <h1 class="title">Welcome to NoteApp</h1>

        <p class="description">
          Capture your thoughts, ideas, and inspirations in a beautiful and organized way. 
          Your notes are stored securely in your browser.
        </p>
      </div>

      {/* <!-- Buttons Section --> */}
      <div class="buttons">
        <Link to="/home"><button class="btn primary">
          {/* <!-- FileText Icon --> */}
          <svg xmlns="http://www.w3.org/2000/svg" class="btn-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20h9" />
          </svg>
          Create Note
        </button></Link>

        <Link to="/notes"><button class="btn secondary">
          View All Notes
        </button></Link>
      </div>

      {/* <!-- Steps Section --> */}
      <div class="steps">
        <div class="step-card">
          <div class="step-icon violet">
            <span>1</span>
          </div>
          <h4>Create Notes</h4>
          <p>Write down your thoughts with custom colors</p>
        </div>

        <div class="step-card">
          <div class="step-icon purple">
            <span>2</span>
          </div>
          <h4>Organize</h4>
          <p>All your notes in one beautiful place</p>
        </div>

        <div class="step-card">
          <div class="step-icon violet">
            <span>3</span>
          </div>
          <h4>Access Anytime</h4>
          <p>Your notes saved locally in your browser</p>
        </div>
      </div>

    </div>
  </div>
    </div>
  )
}

export default NavHome
