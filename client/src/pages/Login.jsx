import { useState } from 'react';

const BASE = `${import.meta.env.VITE_API_URL || ''}/api/auth`;

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const form = Object.fromEntries(new FormData(e.target));
    try {
      const res = await fetch(`${BASE}/${isRegister ? 'register' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const body = await res.json();
      if (!body.success) return setError(body.error);
      localStorage.setItem('token', body.data.token);
      onLogin();
    } catch {
      setError('Cannot reach the server.');
    }
  };

  return (
    <form className="card" onSubmit={submit} style={{ maxWidth: 360, margin: '60px auto', display: 'grid', gap: 12 }}>
      <h2>{isRegister ? 'Register' : 'Log in'}</h2>
      {isRegister && <input name="name" placeholder="Name" required />}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password (6+ characters)" minLength="6" required />
      {isRegister && <input name="teamCode" placeholder="Team code" required />}
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <button className="btn">{isRegister ? 'Register' : 'Log in'}</button>
      <button type="button" className="btn" onClick={() => { setIsRegister(!isRegister); setError(''); }}>
        {isRegister ? 'I have an account' : 'Create an account'}
      </button>
    </form>
  );
}