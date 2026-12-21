
const express = require('express');
const About = require('../models/about.model');

const router = express.Router();

const ABOUT_FIELDS = ['hero', 'missionVision', 'approach', 'values'];

const isValidBody = (body) => (
  body && typeof body === 'object' && !Array.isArray(body)
);

const pickAboutFields = (body) => ABOUT_FIELDS.reduce((payload, field) => {
  if (Object.prototype.hasOwnProperty.call(body, field)) {
    payload[field] = body[field];
  }
  return payload;
}, {});

const missingFields = (payload) => ABOUT_FIELDS.filter(
  (field) => !Object.prototype.hasOwnProperty.call(payload, field)
);

const handleAboutError = (res, error, operation) => {
  console.error(`${operation} ABOUT ERROR:`, error);

  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'About data validation failed',
      error: error.message
    });
  }

  return res.status(500).json({
    success: false,
    message: `Failed to ${operation.toLowerCase()} About data`
  });
};

// GET /api/about
// Returns the published About page for the public website.F
router.get('/', async (req, res) => {
  try {
    const about = await About.findOne({ isPublished: true }).lean().exec();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: 'About page not published yet'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'About data fetched successfully',
      data: about
    });
  } catch (error) {
    return handleAboutError(res, error, 'FETCH');
  }
});

// GET /api/about/admin
// Returns the complete About document, including unpublished data.
router.get('/admin', async (req, res) => {
  try {
    const about = await About.findOne().lean().exec();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: 'About data not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Admin About data fetched successfully',
      data: about
    });
  } catch (error) {
    return handleAboutError(res, error, 'FETCH ADMIN');
  }
});

// POST /api/about
// Creates the single About document.
router.post('/adminAbout', async (req, res) => {
  if (!isValidBody(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be an About object'
    });
  }

  const payload = pickAboutFields(req.body);
  const missing = missingFields(payload);

  if (missing.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'All About sections are required',
      missing
    });
  }

  try {
    const existingAbout = await About.findOne().select('_id').lean().exec();

    if (existingAbout) {
      return res.status(409).json({
        success: false,
        message: 'About data already exists. Use PUT to update it.'
      });
    }

    const about = await About.create(payload);

    return res.status(201).json({
      success: true,
      message: 'About page created successfully',
      data: about
    });
  } catch (error) {
    return handleAboutError(res, error, 'CREATE');
  }
});

// PUT /api/about
// Updates the existing About document. Partial section updates are supported.
router.put('/', async (req, res) => {
  if (!isValidBody(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be an About object'
    });
  }

  const payload = pickAboutFields(req.body);

  if (Object.keys(payload).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Provide at least one About section to update'
    });
  }

  try {
    const about = await About.findOneAndUpdate(
      {},
      { $set: payload },
      { new: true, runValidators: true }
    ).exec();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: 'About data not found. Use POST to create it first.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'About page updated successfully',
      data: about
    });
  } catch (error) {
    return handleAboutError(res, error, 'UPDATE');
  }
});

// DELETE /api/about
// Deletes the single About document.
router.delete('/', async (req, res) => {
  try {
    const about = await About.findOneAndDelete({}).exec();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: 'About data not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'About page deleted successfully',
      data: about
    });
  } catch (error) {
    return handleAboutError(res, error, 'DELETE');
  }
});

// PUT /api/about/publish
router.put('/publish', async (req, res) => {
  try {
    const about = await About.findOneAndUpdate(
      {},
      { $set: { isPublished: true } },
      { new: true, runValidators: true }
    ).exec();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: 'Please create About data before publishing'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'About page published successfully',
      data: about
    });
  } catch (error) {
    return handleAboutError(res, error, 'PUBLISH');
  }
});

// PUT /api/about/unpublish
router.put('/unpublish', async (req, res) => {
  try {
    const about = await About.findOneAndUpdate(
      {},
      { $set: { isPublished: false } },
      { new: true }
    ).exec();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: 'About data not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'About page unpublished successfully',
      data: about
    });
  } catch (error) {
    return handleAboutError(res, error, 'UNPUBLISH');
  }
});

module.exports = router;
