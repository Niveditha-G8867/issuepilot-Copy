import { useCallback, useEffect, useState } from 'react';
import { bugApi } from '../services/bugApi.js';
import { useBugFilters } from '../context/BugContext.jsx';
import FilterBar from '../components/FilterBar.jsx';
import BugCard from '../components/BugCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

const RANK = { Critical: 4, High: 3, Medium: 2, Low: 1 };

export default function BugList() {
  const { filters } = useBugFilters();
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    const timer = setTimeout(async () => {
      try {
        const result = await bugApi.list(filters, controller.signal);
        if (!controller.signal.aborted) setBugs(result);
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 300);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [filters, version]);

  const handleDelete = async (bug) => {
    if (!window.confirm(`Delete "${bug.title}"?`)) return;
    setDeletingId(bug._id);
    setActionError('');
    try {
      await bugApi.remove(bug._id);
      reload();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const sortedBugs = [...bugs].sort((a, b) => {
    if (filters.sort === 'priority') return RANK[b.priority] - RANK[a.priority];
    const newestFirst = new Date(b.createdAt) - new Date(a.createdAt);
    return filters.sort === 'oldest' ? -newestFirst : newestFirst;
  });

  return (
    <>
      <h1>All bugs</h1>
      <FilterBar />
      {actionError && <ErrorMessage message={actionError} />}
      {error ? <ErrorMessage message={error} onRetry={reload} />
        : loading ? <Loader />
        : bugs.length === 0 ? <p className="empty">No bugs match these filters.</p>
        : (
          <>
            <p className="meta">{bugs.length} {bugs.length === 1 ? 'bug' : 'bugs'}</p>
            <div className="grid">
              {sortedBugs.map((b) => <BugCard key={b._id} bug={b} onDelete={handleDelete} deleting={deletingId === b._id} />)}
            </div>
          </>
        )}
    </>
  );
}