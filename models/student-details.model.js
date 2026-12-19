
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    registrationNo: {
      type: String,
      unique: true,
      required: true,
      trim: true
    },

    studentName: {
      type: String,
      required: true,
      trim: true
    },

    fatherName: {
      type: String,
      required: true,
      trim: true
    },

    motherName: {
      type: String,
      trim: true
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    mobile: {
      type: String,
      required: true,
      trim: true
    },

    alternateMobile: {
      type: String,
      trim: true
    },

    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"]
    },

    dateOfBirth: {
      type: Date,
      required: true
    },

    address: {
      type: String,
      required: true,
      trim: true
    },

    city: {
      type: String,
      trim: true
    },

    state: {
      type: String,
      trim: true
    },
    district: {
      type: String,
      trim: true
    },

    pincode: {
      type: String,
      trim: true
    },

    qualification: {
      type: String,
      trim: true
    },

    course: {
      type: String,
      required: true,
      trim: true
    },

    duration: {
      type: String,
      required: true
    },

    admissionDate: {
      type: Date,
      required: true,
      default: Date.now
    },

    joiningDate: {
      type: Date
    },

    endDate: {
      type: Date
    },

    trainingCenter: {
      type: String,
      default: "Career Groups Of Computer Education"
    },

    photo: {
      type: String
    },

    status: {
      type: String,
      enum: ["Active", "Completed", "Pending", "Cancelled"],
      default: "Active"
    }
  },
  {
    timestamps: true
  }
);

const Student = mongoose.model("Student-details", studentSchema);

module.exports = Student;
