import Login from '@/features/auth/components/login';
import Link from 'next/link';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign in — SeatLock',
};

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-6 py-16">
      <Link href="/events" className="mb-10 self-start text-fg">
        <span className="font-display text-2xl font-bold tracking-tight">
          seatlock
        </span>
      </Link>
      <Login />
    </main>
  );
}
