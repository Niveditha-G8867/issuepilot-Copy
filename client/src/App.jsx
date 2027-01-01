import { useEffect, useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import BugList from './pages/BugList.jsx';
import ReportBug from './pages/ReportBug.jsx';
import EditBug from './pages/EditBug.jsx';
import Login from './pages/Login.jsx';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
    const [loggedIn, setLoggedIn] = useState(() => Boolean(localStorage.getItem('token')));

  useEffect(() => setMenuOpen(false), [pathname]);
  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
  return (
    <div className="layout">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main">
        <Navbar onMenu={() => setMenuOpen(true)} />
        <main className="content">
                    <button className="btn" onClick={() => { localStorage.removeItem('token'); setLoggedIn(false); }}>Log out</button>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bugs" element={<BugList />} />
            <Route path="/report" element={<ReportBug />} />
            <Route path="/bugs/:id/edit" element={<EditBug />} />
            <Route path="*" element={<p className="empty">Page not found. <Link to="/">Go to dashboard</Link></p>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
