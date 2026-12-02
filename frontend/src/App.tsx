import { useState } from 'react';
import type { FormEvent } from 'react';

type ServiceTab = 'book' | 'pnr' | 'schedule';

function App() {
  const [activeTab, setActiveTab] = useState<ServiceTab>('book');
  const [notice, setNotice] = useState('');

  // Handle train search until the backend search API is connected.
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice('Train search will be enabled when the backend and database are connected.');
  }

  // Change the active railway service panel.
  function selectTab(tab: ServiceTab) {
    setActiveTab(tab);
    setNotice('');
  }

  return (
    <div className="app">
      <div className="announcement">
        <div className="wrap announcement-inner">
          <span><span className="announcement-dot" /> SmartRail — A simpler way to plan your journey</span>
          <span className="announcement-right">Passenger services <b>·</b> Easy booking <b>·</b> Travel made simple</span>
        </div>
      </div>

      <header className="header">
        <div className="wrap header-inner">
          <a className="brand" href="#home" aria-label="SmartRail home">
            <span className="brand-symbol"><span>SR</span></span>
            <span className="brand-text"><strong>SmartRail</strong><small>RAILWAY RESERVATION</small></span>
          </a>

          <nav className="navigation" aria-label="Main navigation">
            <a className="nav-link current" href="#home">Home</a>
            <a className="nav-link" href="#services">Our services</a>
            <a className="nav-link" href="#routes">Popular routes</a>
            <a className="nav-link" href="#about">About us</a>
          </nav>

          <div className="header-buttons">
            <button className="sign-in" type="button" onClick={() => setNotice('Passenger sign-in will be available in a later phase.')}>Sign in</button>
            <button className="create-account" type="button" onClick={() => setNotice('Account registration will be available in a later phase.')}>Create account <span>↗</span></button>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-pattern" />
          <div className="wrap hero-content">
            <div className="hero-copy">
              <div className="hero-tag"><span /> YOUR JOURNEY, OUR COMMITMENT</div>
              <h1>Every journey<br />begins with a <em>plan.</em></h1>
              <p>Discover a better way to travel by train. Search routes, explore schedules and keep your journey organised with SmartRail.</p>
              <div className="hero-assurance">
                <span><i>✓</i> Simple booking experience</span>
                <span><i>✓</i> Convenient journey access</span>
              </div>
            </div>
            <div className="hero-side-note">
              <span className="side-note-line" />
              <span>YOUR NEXT STOP<br /><strong>STARTS HERE.</strong></span>
            </div>
          </div>
          <div className="rail-art" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /></div>
        </section>

        <section className="booking-wrap wrap" aria-label="Railway booking services">
          <div className="booking-panel">
            <div className="booking-top">
              <div>
                <span className="eyebrow">PLAN YOUR TRIP</span>
                <h2>Where are you travelling?</h2>
                <p>Enter your journey details to get started.</p>
              </div>
              <div className="booking-badge"><span>✦</span> SMART TRAVEL STARTS HERE</div>
            </div>

            <div className="tabs" role="tablist" aria-label="Booking services">
              <button type="button" role="tab" aria-selected={activeTab === 'book'} className={activeTab === 'book' ? 'tab active' : 'tab'} onClick={() => selectTab('book')}><span className="tab-icon">↗</span> Book ticket</button>
              <button type="button" role="tab" aria-selected={activeTab === 'pnr'} className={activeTab === 'pnr' ? 'tab active' : 'tab'} onClick={() => selectTab('pnr')}><span className="tab-icon">⌕</span> PNR status</button>
              <button type="button" role="tab" aria-selected={activeTab === 'schedule'} className={activeTab === 'schedule' ? 'tab active' : 'tab'} onClick={() => selectTab('schedule')}><span className="tab-icon">◷</span> Train schedule</button>
            </div>

            {activeTab === 'book' && (
              <form className="booking-form" onSubmit={handleSearch}>
                <div className="form-fields">
                  <label className="field station">
                    <span className="field-label">FROM STATION</span>
                    <span className="field-control"><i className="station-dot from-dot" /><input type="text" name="from" placeholder="Enter departure station" required /></span>
                  </label>
                  <div className="swap-mark" aria-hidden="true">⇄</div>
                  <label className="field station">
                    <span className="field-label">TO STATION</span>
                    <span className="field-control"><i className="station-dot to-dot" /><input type="text" name="to" placeholder="Enter destination station" required /></span>
                  </label>
                  <label className="field">
                    <span className="field-label">JOURNEY DATE</span>
                    <span className="field-control"><input type="date" name="journeyDate" required /></span>
                  </label>
                  <label className="field">
                    <span className="field-label">TRAVEL CLASS</span>
                    <span className="field-control"><select name="travelClass" defaultValue="all"><option value="all">All Classes</option><option value="sleeper">Sleeper (SL)</option><option value="third-ac">AC 3 Tier (3A)</option><option value="second-ac">AC 2 Tier (2A)</option><option value="first-ac">AC First Class (1A)</option></select></span>
                  </label>
                </div>
                <div className="form-bottom">
                  <span className="form-caption"><span>ⓘ</span> Please check your journey details before searching.</span>
                  <button className="search-button" type="submit">Search trains <span>→</span></button>
                </div>
              </form>
            )}

            {activeTab === 'pnr' && (
              <form className="single-form" onSubmit={(event) => { event.preventDefault(); setNotice('PNR status lookup will be available when the booking API is implemented.'); }}>
                <label className="field">
                  <span className="field-label">ENTER YOUR PNR NUMBER</span>
                  <span className="field-control"><input type="text" name="pnr" inputMode="numeric" minLength={10} maxLength={10} placeholder="Enter 10-digit PNR number" required /></span>
                </label>
                <button className="search-button" type="submit">Check PNR status <span>→</span></button>
              </form>
            )}

            {activeTab === 'schedule' && (
              <form className="single-form" onSubmit={(event) => { event.preventDefault(); setNotice('Train schedule search will be available when the train API is implemented.'); }}>
                <label className="field">
                  <span className="field-label">TRAIN NAME OR NUMBER</span>
                  <span className="field-control"><input type="text" name="train" placeholder="Enter train name or number" required /></span>
                </label>
                <button className="search-button" type="submit">Find train <span>→</span></button>
              </form>
            )}
            {notice && <p className="notice" role="status">{notice}</p>}
          </div>
          <div className="booking-footnote"><span className="footnote-star">✦</span> One place for your essential railway travel services.</div>
        </section>

        <section className="wrap services" id="services">
          <div className="section-title">
            <div><span className="eyebrow">MADE FOR YOUR CONVENIENCE</span><h2>Travel services, made simple.</h2></div>
            <p>Access the information you need, whenever you need it.</p>
          </div>
          <div className="service-cards">
            <button className="service-card" type="button" onClick={() => selectTab('pnr')}>
              <span className="service-icon pnr-icon">⌕</span><span className="service-copy"><strong>PNR enquiry</strong><small>Get the latest booking status with your PNR number.</small></span><span className="service-arrow">↗</span>
            </button>
            <button className="service-card" type="button" onClick={() => setNotice('Your booking history will be available after passenger accounts are implemented.')}>
              <span className="service-icon booking-icon">▤</span><span className="service-copy"><strong>My bookings</strong><small>Keep your reservation details together in one place.</small></span><span className="service-arrow">↗</span>
            </button>
            <button className="service-card" type="button" onClick={() => selectTab('schedule')}>
              <span className="service-icon schedule-icon">◷</span><span className="service-copy"><strong>Train information</strong><small>Explore train schedules and route information.</small></span><span className="service-arrow">↗</span>
            </button>
          </div>
        </section>

        <section className="popular-section" id="routes">
          <div className="wrap popular-inner">
            <div className="section-title">
              <div><span className="eyebrow">EXPLORE WITH SMARTRAIL</span><h2>Plan your next destination.</h2></div>
              <p>Popular journeys across India.</p>
            </div>
            <div className="route-cards">
              <article className="route-card"><div className="route-code">KA <span>›</span> KA</div><div className="route-names"><strong>Bengaluru</strong><span>to</span><strong>Mysuru</strong></div><small>Karnataka</small></article>
              <article className="route-card"><div className="route-code">KA <span>›</span> TN</div><div className="route-names"><strong>Bengaluru</strong><span>to</span><strong>Chennai</strong></div><small>South India</small></article>
              <article className="route-card"><div className="route-code">KA <span>›</span> KL</div><div className="route-names"><strong>Bengaluru</strong><span>to</span><strong>Kochi</strong></div><small>South India</small></article>
            </div>
            <p className="route-disclaimer">Illustrative popular routes. Train availability and schedules will be shown after the railway data is connected.</p>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="wrap about-inner">
            <div><span className="eyebrow">ABOUT SMARTRAIL</span><h2>Thoughtful travel.<br /><em>Clear information.</em></h2></div>
            <p>SmartRail is a college-level railway reservation system project focused on making essential train travel services easy to use. We are building a simple, accessible experience for searching trains, managing bookings and checking journey information.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="footer-brand" href="#home"><span className="footer-mark">SR</span><strong>SmartRail</strong></a>
          <span>Railway Reservation System</span>
          <span>Academic project · 2026</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
