import { Router, Request, Response } from 'express';
import { ownersQuery } from './ownersQuery.js';
import { normalizeLastNamePrefix, validatePage } from './ownersValidation.js';

const router = Router();

router.get('/', async (req: Request, res: Response, next) => {
  try {
    const lastNamePrefix = normalizeLastNamePrefix(req.query.lastNamePrefix);
    const page = validatePage(req.query.page);

    const result = await ownersQuery.searchByLastNamePrefix(lastNamePrefix, page);

    res.json(result);
  } catch (error) {
    next(error);
  }
});

export { router as ownersRouter };
