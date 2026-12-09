import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

process.loadEnvFile();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const DAY = 24 * 60 * 60 * 1000;
const ROWS = ['A', 'B', 'C', 'D', 'E'];
const SEATS_PER_ROW = 12;

async function main() {
  // Reset the booking graph so the seed is re-runnable. Only seed users
  // (…@seed.test) are removed — real registered test accounts are kept.
  await prisma.hold.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.order.deleteMany();
  await prisma.seat.deleteMany();
  await prisma.event.deleteMany();
  await prisma.user.deleteMany({ where: { email: { endsWith: '@seed.test' } } });

  const organiser = await prisma.user.create({
    data: { email: 'organiser@seed.test', passwordHash: 'x', role: 'organiser' },
  });
  const buyer = await prisma.user.create({
    data: { email: 'buyer@seed.test', passwordHash: 'x', role: 'buyer' },
  });

  // Future dates (relative) so these always show up as upcoming.
  const events = [
    { title: 'Indie Night', venue: 'Phoenix Hall', startsAt: new Date(Date.now() + 3 * DAY) },
    { title: 'Jazz Evening', venue: 'Blue Room', startsAt: new Date(Date.now() + 10 * DAY) },
    { title: 'Symphony No. 5', venue: 'Royal Opera House', startsAt: new Date(Date.now() + 24 * DAY) },
  ];

  for (const [index, e] of events.entries()) {
    const event = await prisma.event.create({
      data: { ...e, organiserId: organiser.id },
    });

    await prisma.seat.createMany({
      data: ROWS.flatMap((row) =>
        Array.from({ length: SEATS_PER_ROW }, (_, i) => ({
          row,
          number: i + 1,
          // front rows (A/B) cost more
          pricePaise: row === 'A' || row === 'B' ? 120000 : 80000,
          eventId: event.id,
        })),
      ),
    });

    // Pre-hold a scattered few seats on the first event so the map shows
    // available + held side by side.
    if (index === 0) {
      const seats = await prisma.seat.findMany({
        where: { eventId: event.id },
        orderBy: { id: 'asc' },
      });
      const held = seats.filter((_, i) => [2, 3, 14, 27, 40].includes(i));
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
      await prisma.hold.createMany({
        data: held.map((s) => ({ seatId: s.id, userId: buyer.id, expiresAt })),
      });
    }
  }

  console.log(
    `Seeded ${events.length} upcoming events, ${ROWS.length * SEATS_PER_ROW} seats each (first event has 5 pre-held).`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
