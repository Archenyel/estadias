import { Router } from 'express';
import { getProfileController, updateProfileController } from '../controllers/profile.controller.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

export const profileRouter = Router();

profileRouter.get('/', requireAuth, getProfileController);
profileRouter.put('/', requireAuth, updateProfileController);
