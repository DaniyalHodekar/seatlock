'use client';

import { useState, type FormEvent } from 'react';

export type AuthMode = 'signin' | 'signup';

export function AuthForm({
  onSubmit,
  error,
  isPending = false,
}: {
  onSubmit: (mode: AuthMode, email: string, password: string) => void;
  error?: string | null;
  isPending?: boolean;
}) {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const isSignin = mode === 'signin';

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit(mode, email, password);
  }

  return (
    <div>
      <h1 className="font-display text-5xl font-bold text-fg">
        {isSignin ? 'Welcome back' : 'Create your account'}
      </h1>
      <p className="mt-3 text-fg-dim">
        {isSignin
          ? 'Sign in to hold your seats.'
          : 'Make an account and start booking.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm text-fg-dim">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-fg transition-colors placeholder:text-fg-dim focus:border-spotlight focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm text-fg-dim">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isSignin ? 'current-password' : 'new-password'}
              required
              minLength={8}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-lg border border-line bg-surface px-4 py-3 pr-12 text-fg transition-colors placeholder:text-fg-dim focus:border-spotlight focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(s => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex items-center px-4 text-fg-dim transition-colors hover:text-fg"
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>

        {error && <p className="text-sm text-red-300">{error}</p>}

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-full bg-spotlight px-5 py-3 font-semibold text-ink transition hover:brightness-110 disabled:opacity-60"
        >
          {isPending ? 'One moment…' : isSignin ? 'Sign in' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-sm text-fg-dim">
        {isSignin ? 'New to seatlock? ' : 'Already have an account? '}
        <button
          type="button"
          onClick={() => setMode(isSignin ? 'signup' : 'signin')}
          className="font-medium text-fg underline-offset-4 hover:text-spotlight hover:underline"
        >
          {isSignin ? 'Create an account' : 'Sign in'}
        </button>
      </p>
    </div>
  );
}

function EyeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M17.94 17.94A10.5 10.5 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.5 9.5 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12A3 3 0 1 1 9.88 9.88" />
      <path d="M1 1l22 22" />
    </svg>
  );
}
