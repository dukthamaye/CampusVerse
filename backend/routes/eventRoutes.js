
const express = require("express");
const Event = require("../models/Event");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// GET ALL EVENTS
router.get("/", async (req, res) => {
    try {
        const events = await Event.find();

        res.status(200).json(events);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// CREATE EVENT
router.post("/", authMiddleware, async (req, res) => {
    try {
        // Check user role
        if (
            req.user.role !== "studentHead" &&
            req.user.role !== "facultyHead"
        ) {
            return res.status(403).json({
                message: "Only department heads can create events"
            });
        }

        // Get logged-in user's department
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Check department
        if (req.body.department !== user.department) {
            return res.status(403).json({
                message: "You can only create events for your department"
            });
        }

        const newEvent = new Event({
            ...req.body,
            createdBy: user._id
        });

        await newEvent.save();

        res.status(201).json({
            message: "Event created successfully",
            event: newEvent
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


module.exports = router;
