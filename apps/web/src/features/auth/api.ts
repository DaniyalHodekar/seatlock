import { API_BASE_URL } from '@/constants';

type AuthMode = 'signin' | 'signup';

// Authenticates against the API. Throws a user-facing message on failure (so the
// caller can show it), returns the user payload on success. The session cookie is
// set by the server via Set-Cookie — we just need credentials: 'include'.
export async function authenticate(
  mode: AuthMode,
  email: string,
  password: string,
) {
  const path = mode === 'signin' ? '/api/auth/login' : '/api/auth/register';
  const res = await fetch(new URL(path, API_BASE_URL), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });

  // fetch resolves on 4xx/5xx — turn a bad status into an error ourselves.
  if (!res.ok) {
    throw new Error(messageForStatus(res.status));
  }

  return res.json();
}

function messageForStatus(status: number): string {
  if (status === 401) return 'Wrong email or password.';
  if (status === 409) return 'That email is already registered — try signing in.';
  if (status === 400) return 'Please check your email and password.';
  return 'Something went wrong. Please try again.';
}
