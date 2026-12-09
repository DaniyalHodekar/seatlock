import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { EventDto, SeatDto } from '@seatlock/shared';

@Injectable()
export class EventsService {
  constructor(private readonly prismaService: PrismaService) {}

  async findUpcoming(): Promise<EventDto[]> {
    const events = await this.prismaService.event.findMany({
      where: { startsAt: { gt: new Date() } },
      orderBy: { startsAt: 'asc' },
      select: { id: true, title: true, venue: true, startsAt: true },
    });

    return events.map((e) => ({ ...e, startsAt: e.startsAt.toISOString() }));
  }

  async getSeats(eventId: number, userId?: number): Promise<SeatDto[]> {
    const event = await this.prismaService.event.findUnique({
      where: { id: eventId },
      select: { id: true },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    const seats = await this.prismaService.seat.findMany({
      where: { eventId },
      orderBy: [{ row: 'asc' }, { number: 'asc' }],
      select: {
        id: true,
        row: true,
        number: true,
        pricePaise: true,
        ticket: { select: { id: true } },
        holds: {
          where: { expiresAt: { gt: new Date() } },
          select: { userId: true },
          take: 1,
        },
      },
    });

    return seats.map((seat): SeatDto => {
      let status: SeatDto['status'];
      if (seat.ticket) {
        status = 'sold';
      } else if (seat.holds.length > 0) {
        // the viewer's own active hold vs someone else's
        status = seat.holds[0].userId === userId ? 'mine' : 'held';
      } else {
        status = 'available';
      }
      return {
        id: seat.id,
        row: seat.row,
        number: seat.number,
        pricePaise: seat.pricePaise,
        status,
      };
    });
  }
}
