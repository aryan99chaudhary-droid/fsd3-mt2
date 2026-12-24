import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">Campus Events</div>
      <div className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/events">Manage Events</NavLink>
        <NavLink to="/register">Register</NavLink>
        <NavLink to="/registrations">Registrations</NavLink>
      </div>
    </nav>
  );
}
