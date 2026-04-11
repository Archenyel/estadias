import { Router } from 'express';
import { requireAuth } from '../middlewares/authMiddleware.js';
import {
  createServiceRequestController,
  getMyServiceRequestDetailController,
  getMyServiceRequestsController
} from '../controllers/serviceRequest.controller.js';

export const serviceRequestRouter = Router();

serviceRequestRouter.post('/', requireAuth, createServiceRequestController);
serviceRequestRouter.get('/', requireAuth, getMyServiceRequestsController);
serviceRequestRouter.get('/:requestId', requireAuth, getMyServiceRequestDetailController);
