import Redis from 'ioredis';
import { env } from './env';
import logger from '../utils/logger';

let redisClient: Redis | null = null;

export function getRedisClient(): Redis {
  if (!redisClient) {
    redisClient = new Redis(env.REDIS_URL, {
      retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
      },
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
    });

    redisClient.on('connect', () => {
      logger.info('Redis connected successfully');
    });

    redisClient.on('error', (err) => {
      logger.error({ err }, 'Redis connection error');
    });

    redisClient.on('reconnecting', () => {
      logger.warn('Redis reconnecting...');
    });
  }

  return redisClient;
}

export async function checkRedisHealth(): Promise<{ status: 'connected' | 'disconnected'; latencyMs?: number }> {
  try {
    const client = getRedisClient();
    const start = Date.now();
    await client.ping();
    const latencyMs = Date.now() - start;
    return { status: 'connected', latencyMs };
  } catch (error) {
    logger.error({ error }, 'Redis health check failed');
    return { status: 'disconnected' };
  }
}

export async function closeRedisConnection(): Promise<void> {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
    logger.info('Redis connection closed');
  }
}
