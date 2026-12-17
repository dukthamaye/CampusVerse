
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({

    rollNumber: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true,
        enum: ["CSE", "IT", "EEE", "MECH"]
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["student", "studentHead", "facultyHead"],
        default: "student"
    }

}, { timestamps: true });


// Hash password before saving
userSchema.pre("save", async function () {

    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 10);

});


module.exports = mongoose.model("User", userSchema);
