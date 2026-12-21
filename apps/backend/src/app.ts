import express, { type Express } from 'express';
import { healthRouter } from './routes/health';

export function createApp(): Express {
  const app = express();

  app.use(express.json());

  app.use('/api/v1', healthRouter);

  app.use((_req: express.Request, res: express.Response) => {
    res.status(404).json({
      code: 'NOT_FOUND',
      message: 'Route not found',
    });
  });

  return app;
}
