import { Router, type Request, type Response } from 'express';
import type { Pool } from 'pg';
import { OwnerProfileQuery } from './ownerProfileQuery.js';

export function createOwnerProfileRouter(getPool: () => Promise<Pool>): Router {
  const router = Router();

  router.get('/:ownerId', async (req: Request, res: Response) => {
    const rawId = req.params.ownerId as string;

    if (!/^\d+$/.test(rawId)) {
      res.status(400).json({
        code: 'BAD_REQUEST',
        message: 'Invalid owner ID',
      });
      return;
    }

    const ownerId = Number(rawId);

    if (ownerId <= 0) {
      res.status(400).json({
        code: 'BAD_REQUEST',
        message: 'Invalid owner ID',
      });
      return;
    }

    const pool = await getPool();
    const query = new OwnerProfileQuery(pool);
    const profile = await query.execute(ownerId);

    if (!profile) {
      res.status(404).json({
        code: 'NOT_FOUND',
        message: 'Owner not found',
      });
      return;
    }

    res.status(200).json(profile);
  });

  return router;
}
