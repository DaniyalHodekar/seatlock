import { Logger, ValidationPipe, type INestApplication } from '@nestjs/common';
import { RedisStore } from 'connect-redis';
import session from 'express-session';
import { createClient } from 'redis';

export async function configureApp(app: INestApplication) {
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.setGlobalPrefix('api');

  // credentials:true (not `cors:true`) so the browser sends/stores the session
  // cookie. Must name a specific origin — `*` is not allowed with credentials.
  app.enableCors({
    origin: process.env.WEB_ORIGIN ?? 'http://localhost:3001',
    credentials: true,
  });

  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    throw new Error('SESSION_SECRET is not set');
  }

  const logger = new Logger('Redis');
  const redisClient = createClient({
    url: process.env.REDIS_URL ?? 'redis://localhost:6379',
  });
  redisClient.on('error', (err) => logger.error('Redis client error', err));
  await redisClient.connect();

  // Behind a TLS-terminating proxy in production, also set `app.set('trust proxy', 1)`
  // so the `secure` cookie flag is honoured (added at deploy time).
  app.use(
    session({
      store: new RedisStore({ client: redisClient, prefix: 'seatlock:sess:' }),
      secret: sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      },
    }),
  );

  return redisClient;
}
