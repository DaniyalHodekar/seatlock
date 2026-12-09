import { z } from 'zod';

export const seatDto = z.object({
  id: z.number(),
  row: z.string(),
  number: z.number(),
  pricePaise: z.number(),
  status: z.enum(['available', 'held', 'sold', 'mine']),
});

export type SeatDto = z.infer<typeof seatDto>;
