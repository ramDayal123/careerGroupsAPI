
const express = require("express");
const router = express.Router();

const mongoose = require("mongoose");
const Certificate = require("../models/certificate.model");


// ======================================
// GET: Fetch All Certificates
// ======================================

router.get("/getDatacertificate", async (req, res) => {
    try {

        const certificateList = await Certificate.find({}).sort({ createdAt: -1 }).exec();

        console.log("Total Certificates:", certificateList.length);

        console.table(
            certificateList.map(item => ({
                ID: item._id.toString(),
                SerialNo: item.serialNo,
                RegistrationNo: item.registrationNo,
                StudentName: item.studentName,
                FatherName: item.fatherName,
                MotherName: item.motherName,
                DOB: item.dob,
                Course: item.course
            }))
        );

        return res.status(200).json({
            success: true,
            message: "Certificates fetched successfully",
            total: certificateList.length,
            data: certificateList
        });

    } catch (error) {

        console.error("GET CERTIFICATE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch certificates",
            error: error.message
        });
    }
});

// ======================================
// POST: Add New Certificate
// ======================================

router.post("/addDatacertificate", async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                success: false,
                message: "MongoDB is not connected"
            });
        }
        const {
            serialNo,
            registrationNo,
            studentName,
            fatherName,
            motherName,
            dob,
            course,
            duration,
            trainingCenter,
            session,
            issueDate,
            photo,
            modules,
            exams,
            status
        } = req.body;

        // Required validation
        if (
            !serialNo ||
            !registrationNo ||
            !studentName ||
            !fatherName ||
            !motherName ||
            !dob ||
            !course ||
            !issueDate
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        // Duplicate serial number check
        const existingCertificate = await Certificate.findOne({
            serialNo: serialNo
        });

        if (existingCertificate) {
            return res.status(409).json({
                success: false,
                message: "Certificate serial number already exists"
            });
        }

        // Create certificate
        const newCertificate = new Certificate({
            serialNo,
            registrationNo,
            studentName,
            fatherName,
            motherName,
            dob,
            course,
            duration,
            trainingCenter,
            session,
            issueDate,
            photo,
            modules,
            exams,
            status
        });

        const savedCertificate = await newCertificate.save();

        console.log("Certificate Added:", savedCertificate._id);

        return res.status(201).json({
            success: true,
            message: "Certificate created successfully",
            data: savedCertificate
        });

    } catch (error) {

        console.error("POST CERTIFICATE ERROR:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Duplicate certificate record"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Certificate validation failed",
                error: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create certificate",
            error: error.message
        });
    }
});



// ======================================
// PUT: Update Existing Certificate
// ======================================

router.put("/updateDatacertificate/:id", async (req, res) => {
    try {

        // Check MongoDB connection
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                success: false,
                message: "MongoDB is not connected"
            });
        }

        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid certificate ID"
            });
        }

        const {
            serialNo,
            registrationNo,
            studentName,
            fatherName,
            motherName,
            dob,
            course,
            duration,
            trainingCenter,
            session,
            issueDate,
            photo,
            modules,
            exams,
            status
        } = req.body;

        // Required validation
        if (
            !serialNo ||
            !registrationNo ||
            !studentName ||
            !fatherName ||
            !motherName ||
            !dob ||
            !course ||
            !issueDate
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        // Check duplicate serial number
        const existingCertificate = await Certificate.findOne({
            serialNo: serialNo,
            _id: { $ne: id }
        });

        if (existingCertificate) {
            return res.status(409).json({
                success: false,
                message: "Certificate serial number already exists"
            });
        }

        // Update certificate
        const updatedCertificate = await Certificate.findByIdAndUpdate(
            id,
            {
                $set: {
                    serialNo,
                    registrationNo,
                    studentName,
                    fatherName,
                    motherName,
                    dob,
                    course,
                    duration,
                    trainingCenter,
                    session,
                    issueDate,
                    photo,
                    modules,
                    exams,
                    status
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        // Check certificate exists
        if (!updatedCertificate) {
            return res.status(404).json({
                success: false,
                message: "Certificate not found"
            });
        }

        console.log("Certificate Updated:", updatedCertificate._id);

        return res.status(200).json({
            success: true,
            message: "Certificate updated successfully",
            data: updatedCertificate
        });

    } catch (error) {

        console.error("UPDATE CERTIFICATE ERROR:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Duplicate certificate record"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Certificate validation failed",
                error: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update certificate",
            error: error.message
        });
    }
});


// ======================================
// DELETE: Delete Certificate By ID
// ======================================

router.delete("/deleteDatacertificate/:id", async (req, res) => {
    try {

        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid certificate ID"
            });
        }

        // Find and Delete
        const deletedCertificate = await Certificate.findByIdAndDelete(id);

        if (!deletedCertificate) {
            return res.status(404).json({
                success: false,
                message: "Certificate not found"
            });
        }

        console.log("Certificate Deleted:", deletedCertificate._id);

        return res.status(200).json({
            success: true,
            message: "Certificate deleted successfully",
            data: deletedCertificate
        });

    } catch (error) {

        console.error("DELETE CERTIFICATE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete certificate",
            error: error.message
        });
    }
});


module.exports = router;
