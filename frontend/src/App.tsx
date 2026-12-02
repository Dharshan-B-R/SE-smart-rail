import { useState } from 'react';
import type { FormEvent } from 'react';

type ServiceTab = 'book' | 'pnr' | 'schedule';

function App() {
  const [activeTab, setActiveTab] = useState<ServiceTab>('book');
  const [notice, setNotice] = useState('');

  // Handle the search form while the live train-search API is being developed.
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice('Train search will be available once the backend and database are connected.');
  }

  // Switch between the booking, PNR and schedule service panels.
  function handleTabChange(tab: ServiceTab) {
    setActiveTab(tab);
    setNotice('');
  }

  return (
    <div className="site-shell">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>Welcome to SmartRail</span>
          <div className="utility-links">
            <a href="#help">Help & Support</a>
            <span className="utility-divider" />
            <span>English</span>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-main">
          <a className="brand" href="#home" aria-label="SmartRail home">
            <span className="brand-emblem"><span>SR</span></span>
            <span className="brand-copy">
              <strong>SmartRail</strong>
              <small>RAILWAY RESERVATION SYSTEM</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a className="nav-item selected" href="#home">Home</a>
            <a className="nav-item" href="#services">Services</a>
            <a className="nav-item" href="#journey-info">Travel information</a>
            <a className="nav-item" href="#help">Contact</a>
          </nav>

          <div className="account-actions">
            <button className="button button-outline" type="button" onClick={() => setNotice('Passenger login will be available in a later development phase.')}>Login</button>
            <button className="button button-primary small-primary" type="button" onClick={() => setNotice('Passenger registration will be available in a later development phase.')}>Create account</button>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="container hero-layout">
            <div className="hero-intro">
              <div className="eyebrow"><span className="eyebrow-line" /> SMARTER WAY TO TRAVEL</div>
              <h1>Your journey.<br /><span>Our priority.</span></h1>
              <p>Plan your journey with ease. Find trains, check schedules and keep your travel details in one place.</p>
              <div className="hero-points">
                <span><i className="point-check">✓</i> Easy booking</span>
                <span><i className="point-check">✓</i> Quick PNR access</span>
              </div>
            </div>

            <div className="booking-card">
              <div className="booking-card-heading">
                <div>
                  <span className="card-overline">TRAVEL PLANNER</span>
                  <h2>Where would you like to go?</h2>
                </div>
                <span className="booking-icon" aria-hidden="true">↗</span>
              </div>

              <div className="service-tabs" role="tablist" aria-label="Railway services">
                <button className={activeTab === 'book' ? 'service-tab active' : 'service-tab'} type="button" role="tab" aria-selected={activeTab === 'book'} onClick={() => handleTabChange('book')}>Book ticket</button>
                <button className={activeTab === 'pnr' ? 'service-tab active' : 'service-tab'} type="button" role="tab" aria-selected={activeTab === 'pnr'} onClick={() => handleTabChange('pnr')}>PNR status</button>
                <button className={activeTab === 'schedule' ? 'service-tab active' : 'service-tab'} type="button" role="tab" aria-selected={activeTab === 'schedule'} onClick={() => handleTabChange('schedule')}>Train schedule</button>
              </div>

              {activeTab === 'book' && (
                <form className="booking-form" onSubmit={handleSearch}>
                  <div className="journey-fields">
                    <label className="input-field station-field">
                      <span>FROM</span>
                      <div className="input-with-icon"><span className="field-icon origin-icon">●</span><input name="from" type="text" placeholder="Departure station" required /></div>
                    </label>
                    <div className="route-connector" aria-hidden="true"><span>↔</span></div>
                    <label className="input-field station-field">
                      <span>TO</span>
                      <div className="input-with-icon"><span className="field-icon destination-icon">●</span><input name="to" type="text" placeholder="Destination station" required /></div>
                    </label>
                  </div>
                  <div className="secondary-fields">
                    <label className="input-field">
                      <span>JOURNEY DATE</span>
                      <input name="journeyDate" type="date" required />
                    </label>
                    <label className="input-field">
                      <span>TRAVEL CLASS</span>
                      <select name="travelClass" defaultValue="all">
                        <option value="all">All Classes</option>
                        <option value="sleeper">Sleeper (SL)</option>
                        <option value="third-ac">AC 3 Tier (3A)</option>
                        <option value="second-ac">AC 2 Tier (2A)</option>
                        <option value="first-ac">AC First Class (1A)</option>
                      </select>
                    </label>
                  </div>
                  <div className="booking-submit-row">
                    <span className="form-hint">Search available trains for your route.</span>
                    <button className="search-submit" type="submit">Search trains <span>→</span></button>
                  </div>
                </form>
              )}

              {activeTab === 'pnr' && (
                <form className="simple-service-form" onSubmit={(event) => { event.preventDefault(); setNotice('PNR lookup will be available when the booking API is implemented.'); }}>
                  <label className="input-field">
                    <span>PNR NUMBER</span>
                    <input name="pnr" type="text" inputMode="numeric" placeholder="Enter your 10-digit PNR number" required minLength={10} maxLength={10} />
                  </label>
                  <div className="booking-submit-row">
                    <span className="form-hint">Check the latest status of your booking.</span>
                    <button className="search-submit" type="submit">Check status <span>→</span></button>
                  </div>
                </form>
              )}

              {activeTab === 'schedule' && (
                <form className="simple-service-form" onSubmit={(event) => { event.preventDefault(); setNotice('Train schedule lookup will be available when the train API is implemented.'); }}>
                  <label className="input-field">
                    <span>TRAIN NUMBER OR NAME</span>
                    <input name="train" type="text" placeholder="Enter train number or name" required />
                  </label>
                  <div className="booking-submit-row">
                    <span className="form-hint">Find route and stop information.</span>
                    <button className="search-submit" type="submit">Find schedule <span>→</span></button>
                  </div>
                </form>
              )}

              {notice && <p className="notice-message" role="status">{notice}</p>}
            </div>
          </div>
          <div className="hero-bottom-accent" />
        </section>

        <section className="container services-section" id="services">
          <div className="section-heading">
            <div>
              <span className="section-label">QUICK ACCESS</span>
              <h2>Railway services</h2>
            </div>
            <p>Everything you need for a smoother journey.</p>
          </div>
          <div className="service-grid">
            <button className="service-card" type="button" onClick={() => handleTabChange('pnr')}>
              <span className="service-card-icon icon-blue">⌕</span>
              <span className="service-card-copy"><strong>PNR status</strong><small>Check your booking status</small></span>
              <span className="service-arrow">→</span>
            </button>
            <button className="service-card" type="button" onClick={() => setNotice('Your booking history will be available after passenger accounts are implemented.')}>
              <span className="service-card-icon icon-green">▤</span>
              <span className="service-card-copy"><strong>My bookings</strong><small>View your booked tickets</small></span>
              <span className="service-arrow">→</span>
            </button>
            <button className="service-card" type="button" onClick={() => handleTabChange('schedule')}>
              <span className="service-card-icon icon-orange">◷</span>
              <span className="service-card-copy"><strong>Train schedule</strong><small>Explore train routes and stops</small></span>
              <span className="service-arrow">→</span>
            </button>
          </div>
        </section>

        <section className="journey-info" id="journey-info">
          <div className="container info-inner">
            <div>
              <span className="section-label">TRAVEL WITH CONFIDENCE</span>
              <h2>Making railway travel<br />simple and accessible.</h2>
            </div>
            <p>SmartRail is a student-developed railway reservation project designed to make essential railway services simple to access. More features will be added as development progresses.</p>
          </div>
        </section>
      </main>

      <footer className="footer" id="help">
        <div className="container footer-inner">
          <a className="footer-brand" href="#home">SmartRail</a>
          <span>Railway Reservation System</span>
          <span>Academic project · 2026</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
