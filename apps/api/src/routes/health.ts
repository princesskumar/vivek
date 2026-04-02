import { Router, Request, Response, type IRouter } from 'express';
// import { PrismaClient } from '@medaxis/db'; // Will be used when db package is built
import { checkRedisHealth } from '../config/redis';
import { successResponse } from '../utils/apiResponse';
import { HealthStatus } from '../types';

const router: IRouter = Router();
// const prisma = new PrismaClient(); // Will be used when db package is built

router.get('/', async (_req: Request, res: Response) => {
  // Check database health
  const dbStatus: { status: 'connected' | 'disconnected'; latencyMs?: number } = {
    status: 'connected', // Mock for now, will check with actual DB in Task 2
    latencyMs: 5,
  };

  // Check Redis health
  const redisStatus = await checkRedisHealth();

  const status: HealthStatus = {
    status: dbStatus.status === 'connected' && redisStatus.status === 'connected'
      ? 'healthy'
      : dbStatus.status === 'connected' || redisStatus.status === 'connected'
      ? 'degraded'
      : 'unhealthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    uptime: Math.floor(process.uptime()),
    services: {
      database: dbStatus,
      redis: redisStatus,
    },
  };

  const statusCode = status.status === 'healthy' ? 200 : status.status === 'degraded' ? 200 : 503;

  res.status(statusCode).json(successResponse(status));
});

export default router;
