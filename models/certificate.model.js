
const mongoose = require('mongoose');


// Exam Schema
// ======================================

const examSchema = new mongoose.Schema({

    subject: {
        type: String,
        required: true,
        trim: true
    },

    fullMarks: {
        type: Number,
        required: true,
        min: 0
    },

    obtainedMarks: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: function(value) {
                return value <= this.fullMarks;
            },
            message: 'Obtained marks cannot exceed full marks'
        }
    }

}, { _id: false });


// ======================================
// Certificate Schema
// ======================================

const certificateSchema = new mongoose.Schema({

    serialNo: {
        type: String,
        required: true,
        trim: true
    },

    registrationNo: {
        type: String,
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
        required: true,
        trim: true
    },

    dob: {
        type: Date,
        required: true
    },

    course: {
        type: String,
        required: true,
        trim: true
    },

    duration: {
        type: String,
        default: '6 MONTH'
    },

    trainingCenter: {
        type: String,
        default: 'Career Groups Of Computer Education'
    },

    session: {
        type: String,
        default: '2026 - 2027'
    },

    issueDate: {
        type: Date,
        required: true
    },
   status: {
    type: String,
    enum: ['Verified', 'Completed', 'Pending'],
    default: 'Pending',
    trim: true
    },

    photo: {
        type: String,
        default: ''
    },

    modules: {
        type: [String],
        default: []
    },

    exams: {
        type: [examSchema],
        default: []
    }

}, {
    timestamps: true,
    collection: 'Certificate'
});


// ======================================
// Export Model
// ======================================

module.exports = mongoose.model(
    'Certificate',
    certificateSchema
);
