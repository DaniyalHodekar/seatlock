import Link from 'next/link';
import { type Metadata } from 'next';
import { SeatSelection } from '@/features/seats/components/seat-selection';

export const metadata: Metadata = {
  title: 'Choose your seats — SeatLock',
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24">
      <header className="flex items-center justify-between py-6">
        <Link href="/events" className="text-fg">
          <span className="font-display text-2xl font-bold tracking-tight">
            seatlock
          </span>
        </Link>
        <Link
          href="/events"
          className="text-sm text-fg-dim transition-colors hover:text-fg"
        >
          All shows
        </Link>
      </header>

      <section className="pt-8 pb-10">
        <h1 className="font-display text-5xl font-bold text-fg sm:text-6xl">
          Choose your seats
        </h1>
        <p className="mt-4 text-fg-dim">
          Select an available seat to hold it for 10 minutes.
        </p>
      </section>

      <SeatSelection eventId={Number(id)} />
    </main>
  );
}
