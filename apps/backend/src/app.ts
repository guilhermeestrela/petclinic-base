import express, { type Express } from 'express';
import type { Pool } from 'pg';
import { healthRouter } from './routes/health';
import { createVeterinariansRouter } from './features/veterinarians/veterinariansRouter';
import { ownersRouter } from './features/owners/ownersRouter.js';

export interface CreateAppDeps {
  pool: Pool;
}

export function createApp(deps: CreateAppDeps): Express {
  const app = express();

  app.use(express.json());

  app.use('/api/v1', healthRouter);
  app.use('/api/v1/veterinarians', createVeterinariansRouter(deps));
  app.use('/api/v1/owners', ownersRouter(async () => deps.pool));

  app.use((_req: express.Request, res: express.Response) => {
    res.status(404).json({
      code: 'NOT_FOUND',
      message: 'Route not found',
    });
  });

  return app;
}
