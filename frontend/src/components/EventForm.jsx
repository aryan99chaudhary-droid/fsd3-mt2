import { useState } from 'react';
import { createEvent } from '../services/event.service';

const initialState = {
  title: '', description: '', category: 'Workshop', venue: '', eventDate: '', maxParticipants: '',
};

export default function EventForm({ onAdded }) {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await createEvent({ ...form, maxParticipants: Number(form.maxParticipants) });
      setForm(initialState);
      onAdded();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h2>Add New Event</h2>
      {error && <p className="error full-width">{error}</p>}
      <label>Title<input name="title" value={form.title} onChange={handleChange} required /></label>
      <label>Category<select name="category" value={form.category} onChange={handleChange}><option>Workshop</option><option>Seminar</option><option>Hackathon</option><option>Competition</option></select></label>
      <label className="full-width">Description<textarea name="description" value={form.description} onChange={handleChange} required /></label>
      <label>Venue<input name="venue" value={form.venue} onChange={handleChange} required /></label>
      <label>Date<input type="datetime-local" name="eventDate" value={form.eventDate} onChange={handleChange} required /></label>
      <label>Max Participants<input type="number" min="1" name="maxParticipants" value={form.maxParticipants} onChange={handleChange} required /></label>
      <button className="primary full-width" type="submit">Add Event</button>
    </form>
  );
}
