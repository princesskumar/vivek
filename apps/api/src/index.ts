import { createApp } from './app';
import { env } from './config/env';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {
  // getRedisClient, // Will be used when implementing caching
  closeRedisConnection
} from './config/redis';
import { setupErrorHandlers } from './middleware/errorHandler';
import logger from './utils/logger';

// Setup global error handlers
setupErrorHandlers();

const app = createApp();
const server = app.listen(env.API_PORT, () => {
  const port = env.API_PORT;
  logger.info(`🚀 MedAxis API server running on port ${port}`);
  logger.info(`📊 Health check available at http://localhost:${port}/api/health`);
});

// Graceful shutdown
async function shutdown(signal: string): Promise<void> {
  logger.info(`${signal} received. Starting graceful shutdown...`);

  server.close(async () => {
    logger.info('HTTP server closed');

    try {
      // Close Redis connection
      await closeRedisConnection();
      logger.info('Database connections closed');
    } catch (error) {
      logger.error({ error }, 'Error during shutdown');
    }

    logger.info('Shutdown complete');
    process.exit(0);
  });

  // Force shutdown after 30 seconds
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 30000);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
