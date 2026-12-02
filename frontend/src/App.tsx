import { useState } from 'react';
import type { FormEvent } from 'react';

function App() {
  const [message, setMessage] = useState('');

  // Handle the initial search form until the backend train-search API is connected.
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('Train search will be available after the backend and database are connected.');
  }

  return (
    <div className="app-shell">
      <div className="top-strip">
        <div className="page-width top-strip-inner">
          <span>Welcome to SmartRail</span>
          <span className="top-help">Railway Reservation System</span>
        </div>
      </div>

      <header className="site-header">
        <div className="page-width header-inner">
          <a className="brand" href="/" aria-label="SmartRail home">
            <span className="brand-mark" aria-hidden="true">S</span>
            <span className="brand-name">Smart<span>Rail</span></span>
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            <a className="nav-link active" href="#home">Home</a>
            <a className="nav-link" href="#book-ticket">Book Ticket</a>
            <a className="nav-link" href="#pnr-status">PNR Status</a>
            <a className="nav-link" href="#my-bookings">My Bookings</a>
          </nav>

          <div className="header-actions">
            <button className="login-button" type="button" onClick={() => setMessage('Passenger login will be added in a later phase.')}>Login</button>
            <button className="register-button" type="button" onClick={() => setMessage('Passenger registration will be added in a later phase.')}>Register</button>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="hero-section">
          <div className="page-width hero-content">
            <div className="hero-copy">
              <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>
              <h1>Travel made <span>simple.</span></h1>
              <p>Search trains, plan your journey and manage your bookings — all in one place.</p>
            </div>

            <section className="booking-panel" id="book-ticket" aria-labelledby="booking-title">
              <div className="booking-heading">
                <div>
                  <span className="section-kicker">PLAN YOUR JOURNEY</span>
                  <h2 id="booking-title">Book Train Tickets</h2>
                </div>
                <span className="train-symbol" aria-hidden="true">↗</span>
              </div>

              <form onSubmit={handleSearch}>
                <div className="form-grid">
                  <label className="field">
                    <span>From</span>
                    <input name="from" type="text" placeholder="Departure station" required />
                  </label>
                  <label className="field">
                    <span>To</span>
                    <input name="to" type="text" placeholder="Destination station" required />
                  </label>
                  <label className="field">
                    <span>Journey date</span>
                    <input name="journeyDate" type="date" required />
                  </label>
                  <label className="field">
                    <span>Travel class</span>
                    <select name="travelClass" defaultValue="all">
                      <option value="all">All Classes</option>
                      <option value="sleeper">Sleeper</option>
                      <option value="third-ac">AC 3 Tier</option>
                      <option value="second-ac">AC 2 Tier</option>
                      <option value="first-ac">AC First Class</option>
                    </select>
                  </label>
                </div>
                <div className="form-footer">
                  <p>Choose your stations and preferred journey date.</p>
                  <button className="search-button" type="submit">Search Trains <span aria-hidden="true">→</span></button>
                </div>
                {message && <p className="form-message" role="status">{message}</p>}
              </form>
            </section>
          </div>
        </section>

        <section className="quick-links page-width" aria-label="Quick services">
          <a className="quick-card" href="#pnr-status">
            <span className="quick-icon blue">⌕</span>
            <span><strong>PNR Status</strong><small>Check your booking status</small></span>
            <span className="card-arrow">→</span>
          </a>
          <a className="quick-card" href="#my-bookings">
            <span className="quick-icon green">▤</span>
            <span><strong>My Bookings</strong><small>View your ticket details</small></span>
            <span className="card-arrow">→</span>
          </a>
          <a className="quick-card" href="#journey-info">
            <span className="quick-icon orange">ⓘ</span>
            <span><strong>Travel Information</strong><small>Useful journey information</small></span>
            <span className="card-arrow">→</span>
          </a>
        </section>

        <section className="info-section page-width" id="journey-info">
          <div>
            <span className="section-kicker">WELCOME ABOARD</span>
            <h2>A smoother way to plan your train journey.</h2>
          </div>
          <p>SmartRail is a student-developed railway reservation project. Booking, PNR and account services will be connected as the project development progresses.</p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <span className="footer-brand">SmartRail</span>
          <span>College Project · Railway Reservation System</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
