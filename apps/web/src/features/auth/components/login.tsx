'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthForm, type AuthMode } from './auth-form';
import { authenticate } from '../api';

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(mode: AuthMode, email: string, password: string) {
    setIsPending(true);
    setError(null);
    try {
      await authenticate(mode, email, password);
      router.push('/events');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.',
      );
    } finally {
      setIsPending(false);
    }
  }

  return <AuthForm onSubmit={handleSubmit} error={error} isPending={isPending} />;
}
