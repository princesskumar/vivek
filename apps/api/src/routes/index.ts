import { Router, type IRouter } from 'express';
import healthRouter from './health';

const router: IRouter = Router();

// Health check endpoint
router.use('/health', healthRouter);

// API v1 routes
router.use('/v1', (_req, res) => {
  res.json({
    success: true,
    data: {
      message: 'MedAxis API v1',
      version: '1.0.0',
      endpoints: [
        '/api/health',
        '/api/v1/auth',
        '/api/v1/users',
        '/api/v1/patients',
        '/api/v1/appointments',
        '/api/v1/prescriptions',
        '/api/v1/billing',
        '/api/v1/lab',
        '/api/v1/pharmacy',
        '/api/v1/radiology',
        '/api/v1/inventory',
        '/api/v1/reports',
      ],
    },
  });
});

export default router;
