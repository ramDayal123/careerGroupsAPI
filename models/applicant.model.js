const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    fatherName: {
      type: String,
      required: true,
      trim: true
    },

    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"]
    },

    instituteName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
    },

    mobileNumber: {
      type: String,
      required: true,
      trim: true,
      match: [/^\d{10}$/, "Mobile number must contain 10 digits"]
    },

    aadhaarNumber: {
      type: String,
      required: true,
      trim: true,
      match: [/^\d{12}$/, "Aadhaar number must contain 12 digits"]
    },

    whatsappNumber: {
      type: String,
      required: true,
      trim: true,
      match: [/^\d{10}$/, "WhatsApp number must contain 10 digits"]
    },

    state: {
      type: String,
      required: true,
      trim: true
    },

    district: {
      type: String,
      required: true,
      trim: true
    },

    townVillage: {
      type: String,
      required: true,
      trim: true
    },

    pinCode: {
      type: String,
      required: true,
      trim: true,
      match: [/^\d{6}$/, "PIN code must contain 6 digits"]
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Applicant", applicantSchema);
