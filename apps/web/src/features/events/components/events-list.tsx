import { getEvents } from '../api';
import { EventRow } from './event-row';

// Async server component — the fetch runs on the Next server (SSR), so the
// events are in the initial HTML (SEO + first paint), no client query needed.
export async function EventsList() {
  const events = await getEvents();

  if (events.length === 0) {
    return (
      <div className="border-t border-line py-16 text-center">
        <p className="font-display text-2xl font-semibold text-fg">
          No upcoming shows right now.
        </p>
        <p className="mt-2 text-fg-dim">
          Check back soon — new events are added often.
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-line border-t border-line">
      {events.map(event => (
        <EventRow key={event.id} event={event} />
      ))}
    </ul>
  );
}
