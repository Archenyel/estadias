import { Router } from 'express';
import { requireAuth } from '../middlewares/authMiddleware.js';
import {
  createEvidenceRecordController,
  deleteEvidenceRecordController,
  getEvidenceRecordsController
} from '../controllers/evidence.controller.js';

export const evidenceRouter = Router();

evidenceRouter.post('/', requireAuth, createEvidenceRecordController);
evidenceRouter.get('/', requireAuth, getEvidenceRecordsController);
evidenceRouter.delete('/:evidenceId', requireAuth, deleteEvidenceRecordController);
