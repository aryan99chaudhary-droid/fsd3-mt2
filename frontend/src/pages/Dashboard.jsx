import { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

export default function Dashboard() {
  const [counts, setCounts] = useState({ events: 0, registrations: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getEvents(), getRegistrations()])
      .then(([events, registrations]) => setCounts({ events: events.length, registrations: registrations.length }))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h1>Campus Event Dashboard</h1>
      {error && <p className="error">{error}</p>}
      <div className="stats">
        <article className="card stat"><span>Total Events</span><strong>{counts.events}</strong></article>
        <article className="card stat"><span>Total Registrations</span><strong>{counts.registrations}</strong></article>
      </div>
    </section>
  );
}
