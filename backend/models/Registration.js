
const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({

    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },

    registeredBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    registrationType: {
        type: String,
        enum: ["Individual", "Team"],
        required: true
    },

    teamName: {
        type: String,
        default: ""
    },

    teamMembers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],

    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Free", "Failed"],
        default: "Pending"
    },

    registrationStatus: {
        type: String,
        enum: ["Pending", "Confirmed", "Cancelled"],
        default: "Pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Registration", registrationSchema);
