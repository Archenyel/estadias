import { Router } from 'express';
import {
	getDiagnosticResultController,
	saveGeneralDiagnosticController,
	saveMaturityDiagnosticController
} from '../controllers/diagnostic.controller.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

export const diagnosticRouter = Router();

diagnosticRouter.post('/general', requireAuth, saveGeneralDiagnosticController);
diagnosticRouter.post('/maturity', requireAuth, saveMaturityDiagnosticController);
diagnosticRouter.get('/result', requireAuth, getDiagnosticResultController);
