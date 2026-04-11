import { Router } from 'express';
import { activityRouter } from './activity.routes.js';
import { adminRouter } from './admin.routes.js';
import { authRouter } from './auth.routes.js';
import { catalogRouter } from './catalog.routes.js';
import { diagnosticRouter } from './diagnostic.routes.js';
import { evidenceRouter } from './evidence.routes.js';
import { profileRouter } from './profile.routes.js';
import { serviceRequestRouter } from './serviceRequest.routes.js';

export const apiRouter = Router();

apiRouter.use('/activity', activityRouter);
apiRouter.use('/admin', adminRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/catalog', catalogRouter);
apiRouter.use('/diagnostic', diagnosticRouter);
apiRouter.use('/evidence', evidenceRouter);
apiRouter.use('/profile', profileRouter);
apiRouter.use('/service-requests', serviceRequestRouter);
