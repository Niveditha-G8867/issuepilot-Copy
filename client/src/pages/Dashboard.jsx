import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { bugApi } from '../services/bugApi.js';
import BugCard from '../components/BugCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { PRIORITIES, STATUSES, slug } from '../utils/constants.js';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [stats, bugs] = await Promise.all([bugApi.stats(), bugApi.list()]);
      setData({ stats, recent: bugs.slice(0, 3) });
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (error) return <ErrorMessage message={error} onRetry={load} />;
  if (!data) return <Loader />;
  const { stats, recent } = data;

  return (
    <>
      <h1>Dashboard</h1>
      <section className="stats">
        <div className="card stat"><span>Total bugs</span><strong>{stats.total}</strong></div>
        {STATUSES.map((s) => (
          <div key={s} className={`card stat s-${slug(s)}`}><span>{s}</span><strong>{stats.status[s]}</strong></div>
        ))}
      </section>
      <section className="card">
        <h2>By priority</h2>
        {PRIORITIES.map((p) => (
          <div className="bar-row" key={p}>
            <span>{p}</span>
            <div className="bar"><div className={`p-${slug(p)}`} style={{ width: `${stats.total ? (stats.priority[p] / stats.total) * 100 : 0}%` }} /></div>
            <span>{stats.priority[p]}</span>
          </div>
        ))}
      </section>
      <div className="section-head"><h2>Recent bugs</h2><Link to="/bugs">View all</Link></div>
      {recent.length
        ? <div className="grid">{recent.map((b) => <BugCard key={b._id} bug={b} />)}</div>
        : <p className="empty">No bugs yet. <Link to="/report">Report the first one</Link></p>}
    </>
  );
}
