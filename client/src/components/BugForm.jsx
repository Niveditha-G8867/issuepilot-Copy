import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from './ErrorMessage.jsx';
import { CATEGORIES, PRIORITIES, STATUSES } from '../utils/constants.js';

const BLANK = { title: '', description: '', category: '', priority: 'Medium', status: 'Open', reporter: '' };

const validate = (v) => {
  const errors = {};
  if (v.title.trim().length < 3) errors.title = 'Title must be at least 3 characters';
  if (v.description.trim().length < 10) errors.description = 'Description must be at least 10 characters';
  if (!v.category) errors.category = 'Choose a category';
  if (!v.reporter.trim()) errors.reporter = 'Reporter is required';
  return errors;
};

export default function BugForm({ initial, submitLabel, onSubmit }) {
  const navigate = useNavigate();
  const [values, setValues] = useState(() =>
    Object.fromEntries(Object.entries(BLANK).map(([k, v]) => [k, initial?.[k] ?? v]))
  );
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    setServerError('');
    try {
      await onSubmit(values);
      navigate('/bugs');
    } catch (error) {
      setServerError(error.message);
      setSaving(false);
    }
  };

  const field = (name, label, control) => (
    <label className={`field ${name}`}>
      <span>{label}</span>
      {control}
      {errors[name] && <small>{errors[name]}</small>}
    </label>
  );
  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });
  const options = (list) => list.map((o) => <option key={o}>{o}</option>);

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      {serverError && <ErrorMessage message={serverError} />}
      {field('title', 'Title', <input {...bind('title')} maxLength={120} />)}
      {field('description', 'Description', <textarea {...bind('description')} rows={5} />)}
      {field('category', 'Category', <select {...bind('category')}><option value="">Select…</option>{options(CATEGORIES)}</select>)}
      {field('reporter', 'Reporter', <input {...bind('reporter')} />)}
      {field('priority', 'Priority', <select {...bind('priority')}>{options(PRIORITIES)}</select>)}
      {field('status', 'Status', <select {...bind('status')}>{options(STATUSES)}</select>)}
      <div className="actions">
        <button className="btn primary" disabled={saving}>{saving ? 'Saving…' : submitLabel}</button>
        <button type="button" className="btn" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );
}
