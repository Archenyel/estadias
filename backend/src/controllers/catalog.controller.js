import { getContentCatalog, getContentCatalogById, getServiceCatalog, getServiceCatalogById } from '../services/catalog.service.js';

export const getContentCatalogController = async (req, res, next) => {
  try {
    const items = await getContentCatalog();

    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

export const getContentCatalogDetailController = async (req, res, next) => {
  try {
    const item = await getContentCatalogById(req.params.contentId);

    if (!item) {
      res.status(404).json({ success: false, message: 'Contenido no encontrado' });
      return;
    }

    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

export const getServiceCatalogController = async (req, res, next) => {
  try {
    const items = await getServiceCatalog();

    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

export const getServiceCatalogDetailController = async (req, res, next) => {
  try {
    const item = await getServiceCatalogById(req.params.serviceId);

    if (!item) {
      res.status(404).json({ success: false, message: 'Servicio no encontrado' });
      return;
    }

    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};
