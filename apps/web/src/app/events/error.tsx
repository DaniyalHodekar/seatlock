'use client';

// Route error boundary — catches a failed server-side getEvents().
export default function EventsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-24 text-center">
      <p className="font-display text-3xl font-semibold text-fg">
        We couldn&rsquo;t load the shows.
      </p>
      <p className="mt-2 text-fg-dim">
        Something went wrong on our end. Give it another try.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full border border-line px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-spotlight hover:text-spotlight"
      >
        Try again
      </button>
    </main>
  );
}
