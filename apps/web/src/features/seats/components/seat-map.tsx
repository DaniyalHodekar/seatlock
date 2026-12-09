import { type SeatDto } from '@seatlock/shared';

// The seat map renders the shared contract directly.
export type Seat = SeatDto;

export function SeatMap({
  seats,
  onHold,
  pendingSeatId = null,
}: {
  seats: Seat[];
  onHold: (seatId: number) => void;
  pendingSeatId?: number | null;
}) {
  const rows = groupByRow(seats);

  return (
    <div>
      {/* stage, to orient the map like a real venue */}
      <div className="mx-auto mb-14 w-2/3">
        <div className="rounded-[100%_100%_0_0] border-x border-t border-line py-2.5 text-center text-[0.7rem] font-medium tracking-[0.35em] text-fg-dim">
          STAGE
        </div>
      </div>

      <div className="space-y-3 overflow-x-auto">
        {rows.map(([row, rowSeats]) => (
          <div key={row} className="flex items-center gap-4">
            <span className="w-5 shrink-0 text-center text-xs font-semibold text-fg-dim">
              {row}
            </span>
            <div className="flex flex-wrap gap-2">
              {rowSeats.map(seat => (
                <SeatButton
                  key={seat.id}
                  seat={seat}
                  onHold={onHold}
                  pending={pendingSeatId === seat.id}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-6 text-xs text-fg-dim">
        <Legend className="border border-line bg-surface" label="Available" />
        <Legend className="border border-line bg-surface/40 opacity-50" label="Held" />
        <Legend
          className="border border-line/40 bg-transparent opacity-40"
          label="Sold"
        />
        <Legend className="border border-spotlight bg-spotlight" label="Your pick" />
      </div>
    </div>
  );
}

function SeatButton({
  seat,
  onHold,
  pending,
}: {
  seat: Seat;
  onHold: (seatId: number) => void;
  pending: boolean;
}) {
  const price = `₹${Math.round(seat.pricePaise / 100)}`;
  const label = `Row ${seat.row}, seat ${seat.number}, ${price}, ${seat.status}`;
  const base =
    'flex h-9 w-9 items-center justify-center rounded-md text-xs transition-colors';

  if (seat.status === 'available') {
    return (
      <button
        type="button"
        onClick={() => onHold(seat.id)}
        disabled={pending}
        title={`${seat.row}${seat.number} · ${price}`}
        aria-label={label}
        className={`${base} border font-medium ${
          pending
            ? 'border-spotlight bg-spotlight text-ink'
            : 'border-line bg-surface text-fg-dim hover:border-spotlight hover:text-spotlight'
        }`}
      >
        {pending ? '…' : seat.number}
      </button>
    );
  }

  const taken =
    seat.status === 'mine'
      ? 'border border-spotlight bg-spotlight text-ink'
      : seat.status === 'held'
        ? 'border border-line bg-surface/40 text-fg-dim/40'
        : 'border border-line/40 bg-transparent text-fg-dim/30 line-through';

  return (
    <span
      title={`${seat.row}${seat.number} · ${seat.status}`}
      aria-label={label}
      className={`${base} ${taken}`}
    >
      {seat.number}
    </span>
  );
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`h-4 w-4 rounded ${className}`} aria-hidden />
      {label}
    </span>
  );
}

function groupByRow(seats: Seat[]) {
  const byRow = new Map<string, Seat[]>();
  for (const seat of seats) {
    const list = byRow.get(seat.row) ?? [];
    list.push(seat);
    byRow.set(seat.row, list);
  }
  return [...byRow.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([row, list]) => [row, list.sort((x, y) => x.number - y.number)] as const);
}
