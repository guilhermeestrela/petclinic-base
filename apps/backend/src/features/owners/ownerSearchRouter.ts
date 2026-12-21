import { Router, type Request, type Response } from 'express';
import type { Pool } from 'pg';
import { searchByLastNamePrefix } from './ownersQuery.js';
import { normalizeLastNamePrefix, validatePage } from './ownersValidation.js';

export function createOwnerSearchRouter(getPool: () => Promise<Pool>): Router {
  const router = Router();

  router.get('/', async (req: Request, res: Response) => {
    try {
      const pool = await getPool();
      const lastNamePrefix = normalizeLastNamePrefix(req.query.lastNamePrefix);
      const page = validatePage(req.query.page as string | undefined);

      if (lastNamePrefix === '') {
        res.status(400).json({
          code: 'BAD_REQUEST',
          message: 'lastNamePrefix is required',
        });
        return;
      }

      const result = await searchByLastNamePrefix(pool, lastNamePrefix, page);

      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        code: 'INTERNAL_ERROR',
        message: 'Failed to search owners',
      });
    }
  });

  return router;
}
