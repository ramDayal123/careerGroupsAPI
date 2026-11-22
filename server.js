// FIX: MongoDB crypto error
globalThis.crypto = require("node:crypto").webcrypto;

// Import packages AFTER crypto initialization
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({
    extended: true,
    limit: '10mb'
}));

mongoose.connect("mongodb://127.0.0.1:27017/career_groups")
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(err => console.error("MongoDB Error:", err));

const certificateRoutes = require("./routes/certificate.routes");
const courseRoutes = require("./routes/course.routes");
const loginRoutes = require("./routes/auth/login.routes");

app.use("/api/certificate", certificateRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/auth", loginRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});