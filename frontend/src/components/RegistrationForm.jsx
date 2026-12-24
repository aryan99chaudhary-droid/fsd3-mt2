import { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service';
import { registerStudent } from '../services/registration.service';

const initialState = { studentName: '', rollNumber: '', email: '', department: '', eventId: '' };

export default function RegistrationForm({ onRegistered }) {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { getEvents().then(setEvents).catch((err) => setError(err.message)); }, []);

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submitRegistration = async (event) => {
    event.preventDefault();
    setMessage(''); setError('');
    try {
      await registerStudent(form);
      setForm(initialState);
      setMessage('Student registered successfully!');
      onRegistered();
    } catch (err) { setError(err.message); }
  };

  return (
    <form className="card form-grid" onSubmit={submitRegistration}>
      <h2>Student Registration</h2>
      {message && <p className="success full-width">{message}</p>}
      {error && <p className="error full-width">{error}</p>}
      <label>Student Name<input name="studentName" value={form.studentName} onChange={handleChange} required /></label>
      <label>Roll Number<input name="rollNumber" value={form.rollNumber} onChange={handleChange} required /></label>
      <label>Email<input type="email" name="email" value={form.email} onChange={handleChange} required /></label>
      <label>Department<input name="department" value={form.department} onChange={handleChange} required /></label>
      <label className="full-width">Event<select name="eventId" value={form.eventId} onChange={handleChange} required><option value="">Select an event</option>{events.map((event) => <option key={event._id} value={event._id}>{event.title}</option>)}</select></label>
      <button className="primary full-width" type="submit">Register Student</button>
    </form>
  );
}
