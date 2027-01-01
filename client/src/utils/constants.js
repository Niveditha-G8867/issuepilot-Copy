export const CATEGORIES = ['UI/UX', 'Backend', 'Frontend', 'Database', 'Authentication', 'Performance', 'Validation', 'Other'];
export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
export const STATUSES = ['Open', 'In Progress', 'Resolved'];

export const slug = (value) => value.toLowerCase().replace(/\s+/g, '-');
export const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
