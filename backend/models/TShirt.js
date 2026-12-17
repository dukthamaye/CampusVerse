
const mongoose = require("mongoose");

const tShirtSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    department: {
        type: String,
        enum: ["CSE", "IT", "EEE", "MECH"],
        required: true
    },

    description: {
        type: String
    },

    price: {
        type: Number,
        required: true
    },

    sizes: [{
        type: String,
        enum: ["S", "M", "L", "XL"]
    }],

    designImage: {
        type: String,
        default: ""
    },

    available: {
        type: Boolean,
        default: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, { timestamps: true });

module.exports = mongoose.model("TShirt", tShirtSchema);
