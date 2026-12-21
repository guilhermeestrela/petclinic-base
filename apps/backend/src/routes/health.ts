import { Router, type Request, type Response } from 'express';
import { checkLiveness } from '../health/liveness';
import { checkReadiness } from '../health/readiness';

export const healthRouter = Router();

healthRouter.get('/healthz', (_req: Request, res: Response) => {
  const status = checkLiveness();
  res.status(200).json(status);
});

healthRouter.get('/readyz', async (_req: Request, res: Response) => {
  try {
    const status = await checkReadiness();
    if (status.status === 'UP') {
      res.status(200).json(status);
    } else {
      res.status(503).json(status);
    }
  } catch {
    res.status(503).json({
      status: 'DOWN',
      checks: {
        database: {
          status: 'DOWN',
          details: { error: 'Readiness check failed' },
        },
      },
    });
  }
});
