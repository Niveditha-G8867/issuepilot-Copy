import { Link } from 'react-router-dom';

export default function Navbar({ onMenu }) {
  return (
    <header className="navbar">
      <button className="menu-btn" onClick={onMenu} aria-label="Open menu">☰</button>
      <span className="navbar-title">Bug Tracking and Management</span>
      <Link className="btn primary" to="/report">+ Report bug</Link>
    </header>
  );
}
