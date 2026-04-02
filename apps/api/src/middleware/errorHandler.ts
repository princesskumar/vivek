import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { errorResponse } from '../utils/apiResponse';
import logger from '../utils/logger';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Log the error
  logger.error({
    error: err.message,
    stack: err.stack,
    name: err.name,
  }, 'Error occurred');

  // Handle known application errors
  if (err instanceof AppError) {
    res.status(err.statusCode).json(
      errorResponse(err.code, err.message, 'details' in err ? err['details'] : undefined)
    );
    return;
  }

  // Handle specific error types
  if (err.name === 'SyntaxError' && 'body' in err) {
    res.status(400).json(errorResponse('INVALID_JSON', 'Invalid JSON in request body'));
    return;
  }

  if (err.name === 'UnauthorizedError') {
    res.status(401).json(errorResponse('UNAUTHORIZED', 'Invalid or missing authentication token'));
    return;
  }

  // Handle unexpected errors
  const isDev = process.env.NODE_ENV === 'development';
  res.status(500).json(
    errorResponse(
      'INTERNAL_SERVER_ERROR',
      isDev ? err.message : 'An unexpected error occurred',
      isDev ? err.stack : undefined
    )
  );
}

// Handle uncaught exceptions
export function setupErrorHandlers(): void {
  process.on('uncaughtException', (error) => {
    logger.fatal({ error }, 'Uncaught exception');
    process.exit(1);
  });

  process.on('unhandledRejection', (reason) => {
    logger.fatal({ reason }, 'Unhandled promise rejection');
    process.exit(1);
  });
}
