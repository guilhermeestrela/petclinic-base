import { Router } from 'express';
import type { Pool } from 'pg';
import { createOwnerSearchRouter } from './ownerSearchRouter.js';
import { createOwnerProfileRouter } from './ownerProfileRouter.js';
import { createEditOwnerRouter } from './editOwnerRouter.js';

export function ownersRouter(getPool: () => Promise<Pool>): Router {
  const router = Router();

  router.use('/search', createOwnerSearchRouter(getPool));
  router.put('/:ownerId', createEditOwnerRouter(getPool));
  router.use('/', createOwnerProfileRouter(getPool));

  return router;
}
