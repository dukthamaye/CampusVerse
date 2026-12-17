
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    department: {
        type: String,
        enum: ["CSE", "IT", "EEE", "MECH"],
        required: true
    },

    category: {
        type: String,
        enum: ["Technical", "Non-Technical"],
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    venue: {
        type: String,
        required: true
    },

    prize: {
        type: String
    },

    teamSize: {
        type: Number,
        default: 1
    },

    registrationFee: {
        type: Number,
        required: true,
        default: 0
    },

    studentOrganizers: [{
        name: String,
        year: String,
        phone: String
    }],

    facultyOrganizer: {
        name: String,
        phone: String,
        roomNumber: String,
        block: String
    },

    poster: {
        type: String,
        default: ""
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
