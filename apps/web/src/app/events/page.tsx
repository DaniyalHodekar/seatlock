import Link from 'next/link';
import { Suspense } from 'react';
import { type Metadata } from 'next';
import { EventsList } from '@/features/events/components/events-list';
import { EventsSkeleton } from '@/features/events/components/events-skeleton';

export const metadata: Metadata = {
  title: "What's on — SeatLock",
};

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24">
      <header className="flex items-center justify-between py-6">
        <Link href="/events" className="text-fg">
          <span className="font-display text-2xl font-bold tracking-tight">
            seatlock
          </span>
        </Link>
        <Link
          href="/login"
          className="text-sm text-fg-dim transition-colors hover:text-fg"
        >
          Sign in
        </Link>
      </header>

      <section className="pt-10 pb-10">
        <h1 className="font-display text-7xl leading-[0.92] font-bold text-fg sm:text-8xl">
          What&rsquo;s on
        </h1>
        <p className="mt-5 max-w-md text-lg text-fg-dim">
          Live shows and events. Lock in your seats before they&rsquo;re gone.
        </p>
      </section>

      {/* Only the data-dependent list streams; the chrome above is instant. */}
      <Suspense fallback={<EventsSkeleton />}>
        <EventsList />
      </Suspense>
    </main>
  );
}
