import { useEffect, useState } from 'react';
import { getRegistrations } from '../services/registration.service';

export default function Registrations() {
  const [registrations, setRegistrations] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getRegistrations().then(setRegistrations).catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h1>Registered Students</h1>
      {error && <p className="error">{error}</p>}
      {registrations.length === 0 ? <p className="empty">No registrations yet.</p> : (
        <div className="table-wrap"><table><thead><tr><th>Student</th><th>Roll No.</th><th>Email</th><th>Department</th><th>Event</th></tr></thead><tbody>
          {registrations.map((registration) => <tr key={registration._id}><td>{registration.studentName}</td><td>{registration.rollNumber}</td><td>{registration.email}</td><td>{registration.department}</td><td>{registration.eventId?.title || 'Event removed'}</td></tr>)}
        </tbody></table></div>
      )}
    </section>
  );
}
