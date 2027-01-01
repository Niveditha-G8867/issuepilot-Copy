import { useBugFilters } from '../context/BugContext.jsx';
import { CATEGORIES, PRIORITIES, STATUSES } from '../utils/constants.js';

export default function FilterBar() {
  const { filters, setFilters, resetFilters } = useBugFilters();
  const set = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));
  const select = (key, label, options) => (
    <select aria-label={label} value={filters[key]} onChange={set(key)}>
      <option value="">All {label}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <div className="card filters">
      <input type="search" aria-label="Search bugs" placeholder="Search title, description or reporter" value={filters.search} onChange={set('search')} />
      {select('status', 'statuses', STATUSES)}
      {select('priority', 'priorities', PRIORITIES)}
      {select('category', 'categories', CATEGORIES)}
      <select aria-label="Sort bugs" value={filters.sort || ''} onChange={set('sort')}>
        <option value="">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="priority">Highest priority</option>
      </select>
      <button className="btn" onClick={resetFilters}>Clear</button>
    </div>
  );
}