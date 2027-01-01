import { NavLink } from 'react-router-dom';

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="backdrop" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">✈ IssuePilot</div>
        <nav onClick={onClose}>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/bugs">All bugs</NavLink>
          <NavLink to="/report">Report bug</NavLink>
        </nav>
      </aside>
    </>
  );
}
