'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { SeatMap } from './seat-map';
import { getSeats, holdSeat } from '../api';

export function SeatSelection({ eventId }: { eventId: number }) {
  const queryClient = useQueryClient();

  // Fetch the seats, and re-fetch every 5s so availability stays live as
  // other people hold/buy — this is the use-case TanStack Query is for.
  const { data, isPending, isError } = useQuery({
    queryKey: ['seats', eventId],
    queryFn: () => getSeats(eventId),
    refetchInterval: 5000,
  });

  // Holding a seat is a write. On success, invalidate the seats query so it
  // refetches and the seat flips to "held" in the map.
  const hold = useMutation({
    mutationFn: (seatId: number) => holdSeat(seatId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['seats', eventId] }),
  });

  if (isPending) {
    return <p className="py-16 text-center text-fg-dim">Loading seats…</p>;
  }
  if (isError) {
    return (
      <p className="py-16 text-center text-fg-dim">
        Couldn&rsquo;t load the seats. Try refreshing.
      </p>
    );
  }
  if (!data || data.length === 0) {
    return (
      <p className="py-16 text-center text-fg-dim">
        No seats for this show yet.
      </p>
    );
  }

  return (
    <>
      {hold.isError && (
        <p className="mb-4 text-sm text-red-300">
          {hold.error instanceof Error
            ? hold.error.message
            : 'Could not hold the seat.'}
        </p>
      )}
      <SeatMap
        seats={data}
        onHold={seatId => hold.mutate(seatId)}
        pendingSeatId={hold.isPending ? hold.variables : null}
      />
    </>
  );
}
