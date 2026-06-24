import * as repo from '../services/property.repository.js';

const getAllProperties = async (req, res, next) => {
  try {
    const { city, minPrice, maxPrice } = req.query;
    const filter = {};

    if (city) filter.city = { $regex: city, $options: 'i' };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const properties = await repo.findAll(filter);
    res.json(properties);
  } catch (err) {
    next(err);
  }
};

const getMyProperties = async (req, res, next) => {
  try {
    const properties = await repo.findByAuthor(req.user._id);
    res.json(properties);
  } catch (err) {
    next(err);
  }
};

const getPropertyById = async (req, res, next) => {
  try {
    const property = await repo.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (err) {
    next(err);
  }
};

const createProperty = async (req, res, next) => {
  try {
    const { title, description, price, city, country, type, imageUrls } = req.body;
    const property = await repo.create({
      title,
      description,
      price,
      city,
      country,
      type,
      imageUrls: imageUrls || [],
      author: req.user._id,
    });
    res.status(201).json(property);
  } catch (err) {
    next(err);
  }
};

const updateProperty = async (req, res, next) => {
  try {
    const property = await repo.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    if (property.author._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this listing' });
    }

    const { title, description, price, city, country, type, imageUrls } = req.body;
    Object.assign(property, { title, description, price, city, country, type, imageUrls });
    await repo.save(property);

    res.json(property);
  } catch (err) {
    next(err);
  }
};

const deleteProperty = async (req, res, next) => {
  try {
    const property = await repo.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    if (property.author._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this listing' });
    }

    await repo.remove(property);
    res.json({ message: 'Property deleted' });
  } catch (err) {
    next(err);
  }
};

export {
  getAllProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
};
