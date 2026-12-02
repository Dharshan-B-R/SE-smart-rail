import { useState } from 'react';
import type { FormEvent } from 'react';

type TicketMode = 'reserved' | 'unreserved' | 'platform';
type Service = 'pnr' | 'tracking' | 'coach' | 'food' | 'help' | 'bookings';

function App() {
  const [ticketMode, setTicketMode] = useState<TicketMode>('reserved');
  const [notice, setNotice] = useState('');

  // Show a clear placeholder until the relevant backend service is connected.
  function showService(message: string) {
    setNotice(message);
  }

  // Handle the journey form while train search is being developed.
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    showService('Train search will be available after the backend and database are connected.');
  }

  // Open the selected passenger service.
  function openService(service: Service) {
    const messages: Record<Service, string> = {
      pnr: 'PNR enquiry will be available after the booking API is connected.',
      tracking: 'Live train tracking is planned for a later project phase.',
      coach: 'Coach position information is planned for a later project phase.',
      food: 'Food ordering is outside the current college project scope.',
      help: 'Passenger help and support will be added in a later phase.',
      bookings: 'Your booking history will appear here after passenger accounts are implemented.',
    };
    showService(messages[service]);
  }

  return (
    <div className="rail-app" id="home">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#home">
            <span className="brand-mark"><span>SR</span><i /></span>
            <span><strong>SmartRail</strong><small>INDIAN RAILWAY SERVICES</small></span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a className="selected" href="#home">Home</a>
            <a href="#journey">Plan journey</a>
            <a href="#services">Services</a>
            <a href="#updates">Updates</a>
          </nav>
          <button className="profile-button" onClick={() => showService('Passenger login will be available in a later phase.')} type="button">
            <span className="profile-avatar">♙</span><span>Login / Register</span>
          </button>
        </div>
      </header>

      <main className="page-content">
        <section className="welcome-row">
          <div>
            <span className="welcome-kicker">WELCOME TO SMARTRAIL</span>
            <h1>Good day, traveller <span>✦</span></h1>
            <p>Plan your journey and access railway services, all in one place.</p>
          </div>
          <div className="welcome-date"><span className="date-icon">▦</span><span><small>YOUR TRAVEL COMPANION</small><strong>Every journey, made easier.</strong></span></div>
        </section>

        <section className="journey-card" id="journey">
          <div className="journey-heading">
            <div><span className="section-kicker">JOURNEY PLANNER</span><h2>Where would you like to go?</h2></div>
            <span className="secure-label"><span>●</span> Simple · Convenient · Connected</span>
          </div>

          <div className="ticket-types" role="tablist" aria-label="Ticket type">
            <button type="button" role="tab" aria-selected={ticketMode === 'reserved'} className={ticketMode === 'reserved' ? 'ticket-type active' : 'ticket-type'} onClick={() => { setTicketMode('reserved'); setNotice(''); }}><span className="ticket-symbol">▣</span><span><strong>Reserved</strong><small>Book a train seat</small></span></button>
            <button type="button" role="tab" aria-selected={ticketMode === 'unreserved'} className={ticketMode === 'unreserved' ? 'ticket-type active' : 'ticket-type'} onClick={() => { setTicketMode('unreserved'); setNotice(''); }}><span className="ticket-symbol">▤</span><span><strong>Unreserved</strong><small>General journey</small></span></button>
            <button type="button" role="tab" aria-selected={ticketMode === 'platform'} className={ticketMode === 'platform' ? 'ticket-type active' : 'ticket-type'} onClick={() => { setTicketMode('platform'); setNotice(''); }}><span className="ticket-symbol">♧</span><span><strong>Platform</strong><small>Station entry</small></span></button>
          </div>

          {ticketMode === 'reserved' ? (
            <form className="journey-form" onSubmit={handleSearch}>
              <label className="journey-field"><span>FROM</span><div className="field-entry"><b className="origin-dot" /><input name="from" placeholder="Departure station" required /></div><small>Choose source station</small></label>
              <button className="switch-stations" type="button" aria-label="Swap stations" onClick={() => showService('Enter your stations in the required order to plan your journey.')}>⇄</button>
              <label className="journey-field"><span>TO</span><div className="field-entry"><b className="destination-dot" /><input name="to" placeholder="Destination station" required /></div><small>Choose destination station</small></label>
              <label className="journey-field date-field"><span>JOURNEY DATE</span><div className="field-entry"><input name="date" type="date" required /></div><small>Select your travel date</small></label>
              <label className="journey-field class-field"><span>CLASS</span><div className="field-entry"><select name="class" defaultValue="all"><option value="all">All Classes</option><option value="SL">Sleeper (SL)</option><option value="3A">AC 3 Tier (3A)</option><option value="2A">AC 2 Tier (2A)</option><option value="1A">AC First Class (1A)</option></select></div><small>Choose travel class</small></label>
              <label className="journey-field quota-field"><span>QUOTA</span><div className="field-entry"><select name="quota" defaultValue="general"><option value="general">General</option><option value="tatkal">Tatkal</option><option value="ladies">Ladies</option><option value="senior">Senior Citizen</option></select></div><small>Booking quota</small></label>
              <button className="find-trains" type="submit">Search trains <span>→</span></button>
            </form>
          ) : (
            <div className="coming-panel">
              <div className="coming-icon">{ticketMode === 'unreserved' ? '▤' : '♧'}</div>
              <div><strong>{ticketMode === 'unreserved' ? 'Unreserved ticket' : 'Platform ticket'}</strong><p>This service is not included in the current college project scope. Reserved train booking is available in the journey planner.</p></div>
              <button type="button" onClick={() => { setTicketMode('reserved'); setNotice(''); }}>Book reserved ticket</button>
            </div>
          )}
          {notice && <p className="status-message" role="status">{notice}</p>}
        </section>

        <section className="service-section" id="services">
          <div className="section-heading"><div><span className="section-kicker">QUICK ACCESS</span><h2>Railway services</h2></div><span>Explore useful services</span></div>
          <div className="service-grid">
            <button className="service-tile" onClick={() => openService('pnr')} type="button"><span className="service-icon blue">⌕</span><strong>PNR status</strong><small>Check booking status</small></button>
            <button className="service-tile" onClick={() => openService('tracking')} type="button"><span className="service-icon green">◉</span><strong>Live train status</strong><small>Track your train</small></button>
            <button className="service-tile" onClick={() => openService('coach')} type="button"><span className="service-icon orange">▥</span><strong>Coach position</strong><small>Find your coach</small></button>
            <button className="service-tile" onClick={() => openService('bookings')} type="button"><span className="service-icon violet">▣</span><strong>My bookings</strong><small>View your tickets</small></button>
            <button className="service-tile" onClick={() => openService('food')} type="button"><span className="service-icon red">♨</span><strong>Food on train</strong><small>On-board food service</small></button>
            <button className="service-tile" onClick={() => openService('help')} type="button"><span className="service-icon teal">?</span><strong>Help & support</strong><small>Get travel assistance</small></button>
          </div>
        </section>

        <section className="info-banner" id="updates">
          <div className="banner-emblem">i</div>
          <div><strong>Travel information, all in one place</strong><p>SmartRail brings train search, booking details and passenger enquiries together in a simple interface.</p></div>
          <a href="#journey">Plan your trip <span>→</span></a>
        </section>

        <section className="bottom-section">
          <div className="recent-card">
            <div className="section-heading"><div><span className="section-kicker">YOUR ACTIVITY</span><h2>Recent journeys</h2></div><span className="muted-label">My bookings</span></div>
            <div className="empty-state"><span className="empty-train">♧</span><strong>No journeys yet</strong><p>Your booked journeys will be displayed here.</p></div>
          </div>
          <aside className="help-card"><span className="help-icon">✦</span><h3>Need a little help?</h3><p>Find the railway information you need through our quick service shortcuts.</p><a href="#services">Explore services <span>→</span></a></aside>
        </section>
      </main>

      <footer className="footer"><div className="footer-inner"><a className="footer-brand" href="#home"><span className="footer-mark">SR</span><strong>SmartRail</strong></a><span>Railway Reservation System · Academic Project</span><span>© 2026 SmartRail</span></div></footer>
    </div>
  );
}

export default App;
