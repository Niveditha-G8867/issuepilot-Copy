import { Link } from 'react-router-dom';
import { slug, formatDate } from '../utils/constants.js';

export default function BugCard({ bug, onDelete, deleting }) {
  return (
    <article className={`card bug-card p-${slug(bug.priority)}`}>
      <div className="badges">
        <span className={`badge p-${slug(bug.priority)}`}>{bug.priority}</span>
        <span className={`badge s-${slug(bug.status)}`}>{bug.status}</span>
      </div>
      <h3>{bug.title}</h3>
      <p className="description">{bug.description}</p>
      <p className="meta">
        {bug.category} · {bug.reporter}<br />
        Created {formatDate(bug.createdAt)} · Updated {formatDate(bug.updatedAt)}
      </p>
      <div className="actions">
        <Link className="btn" to={`/bugs/${bug._id}/edit`}>Edit</Link>
        {onDelete && (
          <button className="btn danger" disabled={deleting} onClick={() => onDelete(bug)}>
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        )}
      </div>
    </article>
  );
}
