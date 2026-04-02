import rateLimit from 'express-rate-limit';
import { getRedisClient } from '../config/redis';
import { env } from '../config/env';
import logger from '../utils/logger';

// Custom Redis store for rate limiting
class RedisStore {
  private prefix = 'ratelimit:';

  async increment(key: string): Promise<{ totalHits: number; resetTime?: Date }> {
    const redis = getRedisClient();
    const fullKey = `${this.prefix}${key}`;

    const multi = redis.multi();
    multi.incr(fullKey);
    multi.pexpire(fullKey, env.RATE_LIMIT_WINDOW_MS);

    const results = await multi.exec();
    const count = results?.[0]?.[1] as number || 1;

    const resetTime = new Date(Date.now() + env.RATE_LIMIT_WINDOW_MS);

    return { totalHits: count, resetTime };
  }

  async decrement(key: string): Promise<void> {
    const redis = getRedisClient();
    const fullKey = `${this.prefix}${key}`;
    await redis.decr(fullKey);
  }

  async resetKey(key: string): Promise<void> {
    const redis = getRedisClient();
    const fullKey = `${this.prefix}${key}`;
    await redis.del(fullKey);
  }
}

export const rateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    return req.ip || 'unknown';
  },
  handler: (req, res) => {
    logger.warn({ ip: req.ip }, 'Rate limit exceeded');
    res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests, please try again later',
      },
    });
  },
  store: new RedisStore() as any,
});

// Stricter rate limiter for auth endpoints
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    return req.ip || 'unknown';
  },
  handler: (req, res) => {
    logger.warn({ ip: req.ip }, 'Auth rate limit exceeded');
    res.status(429).json({
      success: false,
      error: {
        code: 'AUTH_RATE_LIMIT_EXCEEDED',
        message: 'Too many authentication attempts, please try again later',
      },
    });
  },
});
