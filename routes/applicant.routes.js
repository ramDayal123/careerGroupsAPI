const express = require("express");
const mongoose = require("mongoose");

const Applicant = require("../models/applicant.model");

const router = express.Router();

const applicantFields = [
  "fullName",
  "fatherName",
  "gender",
  "instituteName",
  "email",
  "mobileNumber",
  "aadhaarNumber",
  "whatsappNumber",
  "state",
  "district",
  "townVillage",
  "pinCode"
];

function getApplicantData(body) {
  return applicantFields.reduce((data, field) => {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }

    return data;
  }, {});
}

function isValidApplicantId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// POST - ADD NEW APPLICANT
router.post("/addApplicant", async (req, res) => {
  try {
    const applicant = await Applicant.create(getApplicantData(req.body));

    return res.status(201).json({
      success: true,
      message: "Applicant details submitted successfully",
      data: applicant
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// GET - ALL APPLICANTS
router.get("/getApplicants", async (_req, res) => {
  try {
    const applicants = await Applicant.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: applicants.length,
      data: applicants
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET - SINGLE APPLICANT
router.get("/getApplicant/:id", async (req, res) => {
  try {
    if (!isValidApplicantId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid applicant ID"
      });
    }

    const applicant = await Applicant.findById(req.params.id);

    if (!applicant) {
      return res.status(404).json({
        success: false,
        message: "Applicant not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: applicant
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// PUT - UPDATE APPLICANT
router.put("/updateApplicant/:id", async (req, res) => {
  try {
    if (!isValidApplicantId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid applicant ID"
      });
    }

    const applicant = await Applicant.findByIdAndUpdate(
      req.params.id,
      getApplicantData(req.body),
      {
        new: true,
        runValidators: true
      }
    );

    if (!applicant) {
      return res.status(404).json({
        success: false,
        message: "Applicant not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Applicant details updated successfully",
      data: applicant
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// DELETE - APPLICANT
router.delete("/deleteApplicant/:id", async (req, res) => {
  try {
    if (!isValidApplicantId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid applicant ID"
      });
    }

    const applicant = await Applicant.findByIdAndDelete(req.params.id);

    if (!applicant) {
      return res.status(404).json({
        success: false,
        message: "Applicant not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Applicant deleted successfully",
      data: applicant
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
