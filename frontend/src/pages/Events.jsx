import { useEffect, useState } from 'react';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import { getEvents } from '../services/event.service';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const loadEvents = () => {
    getEvents().then(setEvents).catch((err) => setError(err.message));
  };

  useEffect(loadEvents, []);

  const filtered = events.filter((event) => event.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <section>
      <h1>Manage Events</h1>
      {error && <p className="error">{error}</p>}
      <EventForm onAdded={loadEvents} />
      <div className="section-heading"><h2>Available Events</h2><input className="search" placeholder="Search by title" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
      <EventList events={filtered} onChanged={loadEvents} />
    </section>
  );
}
