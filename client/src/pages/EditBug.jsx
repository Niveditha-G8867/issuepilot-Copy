import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import BugForm from '../components/BugForm.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { bugApi } from '../services/bugApi.js';

export default function EditBug() {
  const { id } = useParams();
  const [bug, setBug] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      setBug(await bugApi.get(id));
    } catch (err) {
      setError(err.message);
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  if (error) return <ErrorMessage message={error} onRetry={load} />;
  if (!bug || bug._id !== id) return <Loader />;

  return (
    <>
      <h1>Edit bug</h1>
      <BugForm key={id} initial={bug} submitLabel="Save changes" onSubmit={(values) => bugApi.update(id, values)} />
    </>
  );
}
