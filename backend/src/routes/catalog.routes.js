import { Router } from 'express';
import { getContentCatalogController, getServiceCatalogController } from '../controllers/catalog.controller.js';

export const catalogRouter = Router();

catalogRouter.get('/contents', getContentCatalogController);
catalogRouter.get('/services', getServiceCatalogController);
