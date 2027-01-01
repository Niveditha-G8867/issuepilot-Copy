import { createContext, useContext, useState } from 'react';

const BugContext = createContext(null);
const EMPTY = { search: '', status: '', priority: '', category: '' };

// Holds list filters so they survive moving between pages.
export function BugProvider({ children }) {
  const [filters, setFilters] = useState(EMPTY);
  const resetFilters = () => setFilters(EMPTY);
  return <BugContext.Provider value={{ filters, setFilters, resetFilters }}>{children}</BugContext.Provider>;
}

export const useBugFilters = () => useContext(BugContext);
