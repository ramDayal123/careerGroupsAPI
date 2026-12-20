
const express = require('express');
const router = express.Router();

const Enquiry = require('../models/enquiry.model');

// ===============================
// POST - ADD NEW ENQUIRY
// ===============================
router.post('/addEnquiry', async (req, res) => {
  try {

    const { enquiryType, fullName, mobileNumber } = req.body;

    if (!enquiryType || !fullName || !mobileNumber) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const enquiry = new Enquiry({
      enquiryType,
      fullName,
      mobileNumber
    });

    await enquiry.save();

    res.status(201).json({
      success: true,
      message: 'Enquiry added successfully',
      data: enquiry
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ===============================
// GET - ALL ENQUIRIES
// ===============================
router.get('/getEnquiries', async (req, res) => {
  try {

    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: enquiries.length,
      data: enquiries
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ===============================
// GET - SINGLE ENQUIRY
// ===============================
router.get('/getEnquiry/:id', async (req, res) => {
  try {

    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found'
      });
    }

    res.status(200).json({
      success: true,
      data: enquiry
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ===============================
// DELETE - ENQUIRY
// ===============================
router.delete('/deleteEnquiry/:id', async (req, res) => {
  try {

    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Enquiry deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
