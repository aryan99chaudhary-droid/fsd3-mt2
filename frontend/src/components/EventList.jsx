import { deleteEvent } from '../services/event.service';

export default function EventList({ events, onChanged }) {
  const handleDelete = async (event) => {
    if (!window.confirm(`Delete "${event.title}"?`)) return;
    await deleteEvent(event._id);
    onChanged();
  };

  if (!events.length) return <p className="empty">No events available.</p>;

  return (
    <div className="event-grid">
      {events.map((event) => (
        <article className="card event-card" key={event._id}>
          <div className="event-heading"><span className="badge">{event.category}</span><button className="danger" onClick={() => handleDelete(event)}>Delete</button></div>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><strong>Venue:</strong> {event.venue}</p>
          <p><strong>Date:</strong> {new Date(event.eventDate).toLocaleString()}</p>
          <p><strong>Capacity:</strong> {event.maxParticipants}</p>
        </article>
      ))}
    </div>
  );
}
