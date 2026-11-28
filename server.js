// // FIX: MongoDB crypto error
// globalThis.crypto = require("node:crypto").webcrypto;

// // Import packages AFTER crypto initialization
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json({ limit: '10mb' }));
// app.use(express.urlencoded({
//     extended: true,
//     limit: '10mb'
// }));

// mongoose.connect("mongodb://127.0.0.1:27017/career_groups")
//     .then(() => console.log("MongoDB Connected Successfully"))
//     .catch(err => console.error("MongoDB Error:", err));

// const certificateRoutes = require("./routes/certificate.routes");
// const courseRoutes = require("./routes/course.routes");


// app.use("/api/certificate", certificateRoutes);
// app.use("/api/courses", courseRoutes);


// app.listen(5000, () => {
//     console.log("Server running on port local port 5000");
// });



// ==========================================
// Career Groups of Computer Education
// Node.js + Express + MongoDB Server
// Local + Hostinger Production
// ==========================================

// Load environment variables first
require("dotenv").config();

// FIX: MongoDB crypto error
globalThis.crypto = require("node:crypto").webcrypto;

// Import packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ==========================================
// MIDDLEWARE
// ==========================================

const allowedOrigins = [
    process.env.CLIENT_URL,
    "http://localhost:4200",
    "https://careergroups.in",
    "https://www.careergroups.in"
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true
}));

app.use(express.json({ limit: "10mb" }));

app.use(express.urlencoded({
    extended: true,
    limit: "10mb"
}));

// ==========================================
// MONGODB CONNECTION
// ==========================================

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1);
    }
};

// ==========================================
// API ROUTES
// ==========================================

const certificateRoutes = require("./routes/certificate.routes");
const courseRoutes = require("./routes/course.routes");

app.use("/api/certificate", certificateRoutes);
app.use("/api/courses", courseRoutes);

// ==========================================
// HOME API
// ==========================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Career Groups of Computer Education API",
        status: "Running",
        version: "1.0.0"
    });
});

// ==========================================
// HEALTH API
// ==========================================

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        server: "Running",
        database: mongoose.connection.readyState === 1
            ? "Connected"
            : "Disconnected"
    });
});

// ==========================================
// START SERVER
// ==========================================

const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
