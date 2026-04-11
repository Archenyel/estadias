import { Router } from 'express';
import { getContentCatalogController, getContentCatalogDetailController, getServiceCatalogController, getServiceCatalogDetailController } from '../controllers/catalog.controller.js';

export const catalogRouter = Router();

catalogRouter.get('/contents', getContentCatalogController);
catalogRouter.get('/contents/:contentId', getContentCatalogDetailController);
catalogRouter.get('/services', getServiceCatalogController);
catalogRouter.get('/services/:serviceId', getServiceCatalogDetailController);
