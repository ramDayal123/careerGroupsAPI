// const mongoose = require('mongoose');

// const connectDB = async () => {
//   if (!process.env.MONGO_URI) {
//     throw new Error('MONGO_URI environment variable is required');
//   }

//   try {
//     const connection = await mongoose.connect(
//       process.env.MONGO_URI
//     );

//     console.log(
//       `MongoDB Connected: ${connection.connection.host}`
//     );

//     console.log(
//       `Database: ${connection.connection.name}`
//     );

//   } catch (error) {
//     console.error('MongoDB connection failed:', error);
//     throw error;
//   }
// };

// module.exports = connectDB;


const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });