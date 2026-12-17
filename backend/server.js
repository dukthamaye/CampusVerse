
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(express.json());

connectDB();

// Authentication routes
app.use("/api/auth", authRoutes);

// Event routes
app.use("/api/events", eventRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to CampusVerse!");
});

// Protected route (authentication test)
app.get("/api/protected", authMiddleware, (req, res) => {
    res.json({
        message: "You accessed a protected route!",
        user: req.user
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
