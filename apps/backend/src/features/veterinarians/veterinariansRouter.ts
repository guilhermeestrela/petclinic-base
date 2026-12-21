import { Router, type Request, type Response } from 'express';
import type { Pool } from 'pg';
import { listVeterinarians } from './veterinarianQuery';

export interface VeterinariansRouterDeps {
  pool: Pool;
}

export function createVeterinariansRouter(deps: VeterinariansRouterDeps): Router {
  const router = Router();

  router.get('/', async (req: Request, res: Response) => {
    try {
      const page = Math.max(1, Math.trunc(Number(req.query.page) || 1));
      const pageSize = Math.max(1, Math.trunc(Number(req.query.pageSize) || 5));

      const result = await listVeterinarians(deps.pool, { page, pageSize });
      res.status(200).json(result);
    } catch (err) {
      // Failures must not leak SQL, stack traces, or configuration.
      res.status(500).json({
        code: 'INTERNAL_ERROR',
        message: 'An internal error occurred',
      });
    }
  });

  return router;
}
