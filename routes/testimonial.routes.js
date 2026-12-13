const express = require('express');
const mongoose = require('mongoose');
const Testimonial = require('../models/testimonial.model');

const router = express.Router();
const editableFields = ['name', 'course', 'quote', 'image', 'rating', 'isVerified', 'isActive'];

router.use((req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'MongoDB is not connected'
    });
  }
  return next();
});

const handleTestimonialError = (res, error, operation) => {
  console.error(`${operation} TESTIMONIAL ERROR:`, error);

  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Testimonial validation failed',
      error: error.message
    });
  }

  return res.status(500).json({
    success: false,
    message: `Failed to ${operation.toLowerCase()} testimonial`
  });
};

const isObjectBody = body =>
  body && typeof body === 'object' && !Array.isArray(body);

router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({}).sort({ createdAt: -1 }).exec();
    return res.status(200).json({
      success: true,
      total: testimonials.length,
      data: testimonials
    });
  } catch (error) {
    return handleTestimonialError(res, error, 'FETCH');
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'Invalid testimonial ID' });
  }

  try {
    const testimonial = await Testimonial.findById(id).exec();
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }

    return res.status(200).json({ success: true, data: testimonial });
  } catch (error) {
    return handleTestimonialError(res, error, 'FETCH');
  }
});

router.post('/', async (req, res) => {
  if (!isObjectBody(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be a testimonial object'
    });
  }

  try {
    const testimonial = await Testimonial.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Testimonial created successfully',
      data: testimonial
    });
  } catch (error) {
    return handleTestimonialError(res, error, 'CREATE');
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'Invalid testimonial ID' });
  }
  if (!isObjectBody(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be a testimonial object'
    });
  }

  const updates = Object.fromEntries(
    editableFields
      .filter(field => Object.prototype.hasOwnProperty.call(req.body, field))
      .map(field => [field, req.body[field]])
  );
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Provide at least one editable testimonial field'
    });
  }

  try {
    const testimonial = await Testimonial.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    ).exec();

    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Testimonial updated successfully',
      data: testimonial
    });
  } catch (error) {
    return handleTestimonialError(res, error, 'UPDATE');
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'Invalid testimonial ID' });
  }

  try {
    const testimonial = await Testimonial.findByIdAndDelete(id).exec();
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Testimonial deleted successfully',
      data: testimonial
    });
  } catch (error) {
    return handleTestimonialError(res, error, 'DELETE');
  }
});

module.exports = router;
