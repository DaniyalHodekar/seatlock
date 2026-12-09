import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Session,
} from '@nestjs/common';
import { type SessionData } from 'express-session';
import { EventsService } from './events.service.js';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  getEvents() {
    return this.eventsService.findUpcoming();
  }

  @Get(':id/seats')
  getSeats(
    @Param('id', ParseIntPipe) id: number,
    @Session() session: SessionData,
  ) {
    return this.eventsService.getSeats(id, session.userId);
  }
}
