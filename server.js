
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const certificateRoutes = require("./routes/certificate.routes");
const courseRoutes = require("./routes/course.routes");
const studentDetailsRoutes = require("./routes/student-details.routes");
const galleryRoutes = require("./routes/gallery.routes");
const testimonialRoutes = require("./routes/testimonial.routes");
const registerRouter = require("./routes/register.router");
const loginRouter = require("./routes/login.router");

const additionalCorsOrigins = (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        const isCareerGroupsOrigin = /^https:\/\/([a-z0-9-]+\.)*careergroups\.in$/i.test(origin || "");
        callback(null, !origin || isCareerGroupsOrigin || additionalCorsOrigins.includes(origin));
    },
    credentials: true
}));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({
    limit: "50mb",
    extended: true,
    parameterLimit: 50000
}));


// API Routes
app.use("/api/admin", registerRouter);
app.use("/api/admin", loginRouter);


app.use("/api/certificate", certificateRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/student", studentDetailsRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/testimonials", testimonialRoutes);


// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error("MONGODB_URI is missing");
} else {
    mongoose.connect(MONGODB_URI)
        .then(() => {
            console.log("MongoDB Connected Successfully");
        })
        .catch((error) => {
            console.error("MongoDB Connection Error:", error.message);
        });
}



const cookieParser = require('cookie-parser');

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: [
    'https://careergroups.in',
    'https://admin.careergroups.in'
  ],
  credentials: true
}));


// Start Server After MongoDB Connection
async function startServer() {
    try {
        await mongoose.connect(MONGODB_URI);

        console.log("MongoDB connected successfully");
        console.log("Database:", mongoose.connection.name);

        const PORT = process.env.PORT || 50001;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

startServer();
