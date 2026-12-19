
// const express = require("express");
// const router = express.Router();

// // const Student = require("../models/student.model");
// const studentDetailsModel = require("../models/student-details.model");
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const studentDetailsModel = require("../models/student-details.model");

// =================================
// GENERATE REGISTRATION NUMBER
// =================================

async function generateRegistrationNo() {

  const year = new Date().getFullYear();

  const prefix = `CGCE${year}`;

  const lastStudent = await studentDetailsModel.findOne({
    registrationNo: {
      $regex: `^${prefix}`
    }
  }).sort({ registrationNo: -1 });

  let nextNumber = 1;

  if (lastStudent) {
    const lastNumber = parseInt(
      lastStudent.registrationNo.slice(prefix.length),
      10
    );

    nextNumber = lastNumber + 1;
  }

  return `${prefix}${String(nextNumber).padStart(3, "0")}`;
}


// =================================
// ADD STUDENT ADMISSION API
// =================================

router.post("/addStudent", async (req, res) => {
  try {

    const {
      studentName,
      fatherName,
      motherName,
      email,
      mobile,
      alternateMobile,
      gender,
      dateOfBirth,
      address,
      city,
      state,
      district,
      pincode,
      qualification,
      course,
      duration,
      admissionDate,
      joiningDate,
      endDate,
      trainingCenter,
      photo,
      status
    } = req.body;

    const registrationNo = await generateRegistrationNo();

    const student = new studentDetailsModel({

      registrationNo,
      studentName,
      fatherName,
      motherName,
      email,
      mobile,
      alternateMobile,
      gender,
      dateOfBirth,
      address,
      city,
      state,
      district,
      pincode,
      qualification,
      course,
      duration,
      admissionDate,
      joiningDate,
      endDate,
      trainingCenter,
      photo,
      status

    });

    const savedStudent = await student.save();

    res.status(201).json({
      success: true,
      message: "Student admission successful",
      data: savedStudent
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});


// =================================
// GET ALL STUDENTS API
// =================================

router.get("/getStudents", async (req, res) => {
  try {
    const students = await studentDetailsModel.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: students.length,
      data: students
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


// =================================
// GET SINGLE STUDENT API
// =================================

router.get("/getStudent/:id", async (req, res) => {

  try {

    const student = await studentDetailsModel.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


// =================================
// SEARCH STUDENT API
// =================================

router.get("/searchStudent", async (req, res) => {

  try {

    const search = req.query.search || "";

    const students = await studentDetailsModel.find({

      $or: [
        { registrationNo: { $regex: search, $options: "i" } },
        { studentName: { $regex: search, $options: "i" } },
        { fatherName: { $regex: search, $options: "i" } },
        { mobile: { $regex: search, $options: "i" } },
        { course: { $regex: search, $options: "i" } }
      ]

    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: students.length,
      data: students
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


// =================================
// UPDATE STUDENT API
// =================================

router.put("/updateStudent/:id", async (req, res) => {

  try {

    // Registration number cannot be changed here.
    const updateData = { ...req.body };
    delete updateData.registrationNo;

    const student = await studentDetailsModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


// =================================
// DELETE STUDENT API
// =================================


router.delete("/deleteStudent/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("DELETE STUDENT ID:", id);
    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID"
      });
    }

    // Delete student
    const deletedStudent =
      await studentDetailsModel.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: deletedStudent
    });

  } catch (error) {

    console.error("DELETE STUDENT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


module.exports = router;
