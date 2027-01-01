const BASE = 'http://localhost:5000/api/bugs';

async function request(path = '', options = {}) {
  let response;

  try {
    response = await fetch(BASE + path, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Cannot reach backend server.');
  }

  const body = await response.json().catch(() => null);

  if (!response.ok || !body?.success) {
    throw new Error(body?.error || `Request failed: ${response.status}`);
  }

  return body.data;
}

export const bugApi = {
  list: () => request(''),
  stats: () => request('/stats'),
};