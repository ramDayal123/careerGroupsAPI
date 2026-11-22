const express = require('express');
const mongoose = require('mongoose');
const Course = require('../models/course.model');

const router = express.Router();
const editableFields = ['badge', 'code', 'title', 'description', 'price', 'duration', 'detail'];

router.use((req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'MongoDB is not connected'
    });
  }
  return next();
});

const handleCourseError = (res, error, operation) => {
  console.error(`${operation} COURSE ERROR:`, error);

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Course code already exists'
    });
  }

  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Course validation failed',
      error: error.message
    });
  }

  return res.status(500).json({
    success: false,
    message: `Failed to ${operation.toLowerCase()} course`
  });
};

router.get('/', async (req, res) => {
  try {
    const courses = await Course.find({}).sort({ createdAt: -1 }).exec();
    return res.status(200).json({
      success: true,
      total: courses.length,
      data: courses
    });
  } catch (error) {
    return handleCourseError(res, error, 'FETCH');
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'Invalid course ID' });
  }

  try {
    const course = await Course.findById(id).exec();
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    return res.status(200).json({ success: true, data: course });
  } catch (error) {
    return handleCourseError(res, error, 'FETCH');
  }
});

router.post('/', async (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be a course object'
    });
  }

  try {
    const course = await Course.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: course
    });
  } catch (error) {
    return handleCourseError(res, error, 'CREATE');
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'Invalid course ID' });
  }
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be a course object'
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
      message: 'Provide at least one editable course field'
    });
  }

  try {
    const course = await Course.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    ).exec();

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      data: course
    });
  } catch (error) {
    return handleCourseError(res, error, 'UPDATE');
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'Invalid course ID' });
  }

  try {
    const course = await Course.findByIdAndDelete(id).exec();
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
      data: course
    });
  } catch (error) {
    return handleCourseError(res, error, 'DELETE');
  }
});

module.exports = router;
