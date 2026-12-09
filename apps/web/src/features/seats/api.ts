import { API_BASE_URL } from '@/constants';
import { SeatDto, seatDto } from '@seatlock/shared';

// Public read: the event's seats with their current availability.
export async function getSeats(eventId: number): Promise<SeatDto[]> {
  const url = new URL(`/api/events/${eventId}/seats`, API_BASE_URL).toString();
  const res = await fetch(url, { credentials: 'include' });
  if (!res.ok) {
    throw new Error('Failed to load seats');
  }
  return seatDto.array().parse(await res.json());
}

// Needs the session cookie (the hold route is auth-guarded) → credentials: 'include'.
export async function holdSeat(seatId: number): Promise<void> {
  const url = new URL('/api/holds', API_BASE_URL).toString();
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ seatId }),
  });
  if (!res.ok) {
    if (res.status === 401) throw new Error('Please sign in to hold a seat.');
    if (res.status === 409) throw new Error('That seat was just taken.');
    throw new Error('Could not hold the seat.');
  }
}
