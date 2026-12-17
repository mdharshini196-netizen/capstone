const express = require('express');
const Resource = require('../models/Resource');
const protectAdmin = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

const FIELDS = ['title', 'category', 'description', 'contactNumber', 'websiteLink'];
const pickFields = (body) =>
  FIELDS.reduce((acc, key) => (body[key] !== undefined ? { ...acc, [key]: body[key] } : acc), {});
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/resources?search=&category=   (public)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { search, category } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search) filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' };
    const resources = await Resource.find(filter).sort({ dateAdded: -1 });
    res.json(resources);
  })
);

// GET /api/resources/:id   (public)
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  })
);

// POST /api/resources   (admin)
router.post(
  '/',
  protectAdmin,
  asyncHandler(async (req, res) => {
    const resource = await Resource.create(pickFields(req.body));
    res.status(201).json(resource);
  })
);

// PUT /api/resources/:id   (admin)
router.put(
  '/:id',
  protectAdmin,
  asyncHandler(async (req, res) => {
    const resource = await Resource.findByIdAndUpdate(req.params.id, pickFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  })
);

// DELETE /api/resources/:id   (admin)
router.delete(
  '/:id',
  protectAdmin,
  asyncHandler(async (req, res) => {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json({ message: 'Resource deleted' });
  })
);

module.exports = router;
