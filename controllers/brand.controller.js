import Brand from '../models/brand.model.js'

export const createBrand = async (req, res, next) => {
  try {
    const newBrand = await Brand.create(req.body);
    res.status(201).json(newBrand);
  } catch (error) {
    next(error);
  }
};

export const getBrands = async (req, res, next) => {
  try {
    const brands = await Brand.find();
    res.json(brands);
  } catch (error) {
    next(error);
  }
};