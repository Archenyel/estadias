import { Router } from 'express';
import { authRouter } from './auth.routes.js';
import { catalogRouter } from './catalog.routes.js';

export const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/catalog', catalogRouter);
