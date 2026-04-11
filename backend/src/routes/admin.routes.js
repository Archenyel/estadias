import { Router } from 'express';
import {
	getAdminDashboardController,
	getAdminServiceDetailController,
	getAdminServiceRequestDetailController,
	getAdminServiceRequestsController,
	getAdminServicesController,
	getAdminContentDetailController,
	getAdminContentsController,
	getAdminUserDetailController,
	getAdminUsersController,
	createAdminServiceController,
	createAdminContentController,
	updateAdminServiceController,
	updateAdminServiceRequestController,
	updateAdminServiceStatusController,
	updateAdminContentController,
	updateAdminContentStatusController,
	updateAdminUserController,
	updateAdminUserStageController,
	updateAdminUserStatusController
} from '../controllers/admin.controller.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

export const adminRouter = Router();

adminRouter.get('/dashboard', requireAuth, getAdminDashboardController);
adminRouter.get('/services', requireAuth, getAdminServicesController);
adminRouter.get('/services/:serviceId', requireAuth, getAdminServiceDetailController);
adminRouter.post('/services', requireAuth, createAdminServiceController);
adminRouter.put('/services/:serviceId', requireAuth, updateAdminServiceController);
adminRouter.patch('/services/:serviceId/status', requireAuth, updateAdminServiceStatusController);
adminRouter.get('/service-requests', requireAuth, getAdminServiceRequestsController);
adminRouter.get('/service-requests/:requestId', requireAuth, getAdminServiceRequestDetailController);
adminRouter.patch('/service-requests/:requestId', requireAuth, updateAdminServiceRequestController);
adminRouter.get('/contents', requireAuth, getAdminContentsController);
adminRouter.get('/contents/:contentId', requireAuth, getAdminContentDetailController);
adminRouter.post('/contents', requireAuth, createAdminContentController);
adminRouter.put('/contents/:contentId', requireAuth, updateAdminContentController);
adminRouter.patch('/contents/:contentId/status', requireAuth, updateAdminContentStatusController);
adminRouter.get('/users', requireAuth, getAdminUsersController);
adminRouter.get('/users/:userId', requireAuth, getAdminUserDetailController);
adminRouter.put('/users/:userId', requireAuth, updateAdminUserController);
adminRouter.patch('/users/:userId/status', requireAuth, updateAdminUserStatusController);
adminRouter.patch('/users/:userId/stage', requireAuth, updateAdminUserStageController);
