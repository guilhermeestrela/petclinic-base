import { Router, type Request, type Response } from 'express';
import type { Pool } from 'pg';
import { validateOwnerInput } from './editOwnerValidation.js';
import { EditOwnerQuery } from './editOwnerQuery.js';

export function createEditOwnerRouter(getPool: () => Promise<Pool>): Router {
  const router = Router();

  router.put('/:ownerId', async (req: Request, res: Response) => {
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

    try {
      const input = validateOwnerInput(req.body);
      const pool = await getPool();
      const query = new EditOwnerQuery(pool);
      const updated = await query.execute(ownerId, input);

      if (!updated) {
        res.status(404).json({
          code: 'NOT_FOUND',
          message: 'Owner not found',
        });
        return;
      }

      res.status(200).json({
        id: updated.id,
        firstName: updated.first_name,
        lastName: updated.last_name,
        address: updated.address,
        city: updated.city,
        telephone: updated.telephone,
      });
    } catch (error) {
      if (error instanceof Error && error.message) {
        res.status(400).json({
          code: 'VALIDATION_FAILED',
          message: error.message,
        });
        return;
      }

      res.status(500).json({
        code: 'INTERNAL_ERROR',
        message: 'An unexpected error occurred',
      });
    }
  });

  return router;
}
