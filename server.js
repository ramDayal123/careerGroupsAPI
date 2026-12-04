
// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// // MongoDB Connection
// const MONGODB_URI = process.env.MONGODB_URI;

// if (!MONGODB_URI) {
//     console.log("MongoDB URI is missing. Check .env file");
//     process.exit(1);
// }

// mongoose.connect(MONGODB_URI)
//     .then(() => {
//         console.log("MongoDB connected successfully");
//         console.log("Database:", mongoose.connection.name);
//     })
//     .catch((error) => {
//         console.error("MongoDB connection failed:", error.message);
//     });


// // Server
// const PORT = process.env.PORT || 50001;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });




require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const certificateRoutes = require("./routes/certificate.routes");
const courseRoutes = require("./routes/course.routes");

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({
    limit: "50mb",
    extended: true,
    parameterLimit: 50000
}));


app.use("/api/certificate", certificateRoutes);
app.use("/api/courses", courseRoutes);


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
