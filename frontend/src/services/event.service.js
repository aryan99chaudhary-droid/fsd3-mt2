const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function getEvents() {
  const response = await fetch(`${API_URL}/events`);
  if (!response.ok) throw new Error('Failed to load events');
  return response.json();
}

export async function createEvent(event) {
  const response = await fetch(`${API_URL}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to add event');
  return data;
}

export async function deleteEvent(id) {
  const response = await fetch(`${API_URL}/events/${id}`, { method: 'DELETE' });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Failed to delete event');
  return data;
}
