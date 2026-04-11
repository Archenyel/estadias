import { getContentCatalog, getServiceCatalog } from '../services/catalog.service.js';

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
