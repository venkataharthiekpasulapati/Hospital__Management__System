import React, { useState } from "react";

import './App.css';

const roles = [
  { name: 'Admin', icon: '🛡️', description: 'Manage hospital operations and users.' },
  { name: 'Doctor', icon: '🩺', description: 'Manage appointments and patient care.' },
  { name: 'Patient', icon: '🧑‍⚕️', description: 'Book appointments and view your care.' },
];

function App() {
  const [selectedRole, setSelectedRole] = useState('Admin');
  const activeRole = roles.find((role) => role.name === selectedRole);

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="MediCare home">
          <span className="brand-mark" aria-hidden="true">✚</span>
          <span>MediCare <small>HOSPITAL MANAGEMENT</small></span>
        </a>
        <span className="header-label">A simpler way to care</span>
      </header>

      <main className="main-content">
        <section className="hero" aria-labelledby="welcome-title">
          <div className="eyebrow"><span /> HOSPITAL MANAGEMENT SYSTEM</div>
          <h1 id="welcome-title">Better care starts<br /><span>with better management.</span></h1>
          <p className="intro">
            One connected place to support hospital teams, doctors and patients.
            Choose your portal to explore the MediCare experience.
          </p>

          <h2 className="section-heading">Choose your portal</h2>
          <div className="role-grid" role="group" aria-label="Choose a portal">
            {roles.map((role) => (
              <button
                className={`role-card ${selectedRole === role.name ? 'selected' : ''}`}
                key={role.name}
                type="button"
                aria-pressed={selectedRole === role.name}
                onClick={() => setSelectedRole(role.name)}
              >
                <span className="role-icon" aria-hidden="true">{role.icon}</span>
                <span className="role-name">{role.name}</span>
                <span className="role-description">{role.description}</span>
                <span className="role-arrow" aria-hidden="true">→</span>
              </button>
            ))}
          </div>

          <div className="selection-panel" aria-live="polite">
            <div className="selection-icon">{activeRole.icon}</div>
            <div>
              <span className="selection-label">SELECTED PORTAL</span>
              <h3>{activeRole.name} portal</h3>
              <p>{activeRole.description} Authentication and portal features will be added in upcoming development days.</p>
            </div>
            <span className="status-pill">Day 1 preview</span>
          </div>
        </section>

        <aside className="trust-note">
          <span aria-hidden="true">🔒</span>
          <p><strong>Built with care.</strong> This Day 1 preview contains no real patient data or authentication.</p>
        </aside>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} MediCare HMS</span>
        <span>Day 1 · Project foundation</span>
      </footer>
    </div>
  );
}

export default App;
