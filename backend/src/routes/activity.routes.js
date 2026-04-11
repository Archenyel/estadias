import { Router } from 'express';
import { registerContentViewController } from '../controllers/activity.controller.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

export const activityRouter = Router();

activityRouter.post('/content-view', requireAuth, registerContentViewController);
