const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export function getSession(role) {
  const raw = localStorage.getItem(`rtg_${role}_session`);
  return raw ? JSON.parse(raw) : null;
}

export function saveSession(role, token, account) {
  localStorage.setItem(`rtg_${role}_session`, JSON.stringify({ token, account }));
}

export function clearSession(role) {
  localStorage.removeItem(`rtg_${role}_session`);
}

export async function api(path, { method = 'GET', body, token } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const validationMessage = data.errors?.map((error) => error.msg).join(', ');
    throw new Error(validationMessage || data.message || 'Something went wrong. Please try again.');
  }
  return data;
}
