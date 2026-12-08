import Link from 'next/link';
import { EventDto } from '@seatlock/shared';

export function EventRow({ event }: { event: EventDto }) {
  const date = new Date(event.startsAt);
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const day = date.toLocaleString('en-US', { day: 'numeric' });
  const when = date.toLocaleString('en-US', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <li>
      <Link
        href={`/events/${event.id}`}
        className="group -mx-4 flex items-center gap-6 rounded-xl px-4 py-6 transition-colors hover:bg-surface/40"
      >
        {/* ticket-stub date block */}
        <div className="w-16 shrink-0">
          <div className="text-xs font-semibold tracking-wider text-spotlight">
            {month}
          </div>
          <div className="font-display text-4xl leading-none font-bold text-fg">
            {day}
          </div>
          <div className="mt-1 text-xs text-fg-dim">{when}</div>
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="truncate font-display text-2xl font-semibold text-fg">
            {event.title}
          </h2>
          <p className="mt-1 truncate text-sm text-fg-dim">{event.venue}</p>
        </div>

        <span className="shrink-0 rounded-full border border-line px-4 py-2 text-sm font-medium text-fg-dim transition-colors group-hover:border-spotlight group-hover:text-spotlight">
          Select seats
        </span>
      </Link>
    </li>
  );
}
