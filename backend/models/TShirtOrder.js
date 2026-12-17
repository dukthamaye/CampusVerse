
const mongoose = require("mongoose");

const tShirtOrderSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    tShirt: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TShirt",
        required: true
    },

    size: {
        type: String,
        enum: ["S", "M", "L", "XL"],
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    totalAmount: {
        type: Number,
        required: true
    },

    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Failed"],
        default: "Pending"
    },

    orderStatus: {
        type: String,
        enum: ["Placed", "Confirmed", "Cancelled"],
        default: "Placed"
    }

}, { timestamps: true });

module.exports = mongoose.model("TShirtOrder", tShirtOrderSchema);
