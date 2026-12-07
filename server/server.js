require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { v2: cloudinary } = require("cloudinary");

const employeeRoutes = require("./routes/employeeRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const authRoutes = require("./routes/authRoutes");
const geminiRoutes = require("./routes/geminiRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  })
);

app.use(express.json());

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Health check
app.get("/api/health", (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? "ok" : "degraded",
    message: databaseConnected
      ? "PulseWorks API is running"
      : "API is running, but MongoDB is unavailable",
    databaseConnected,
  });
});

// Upload routes
app.use("/api/uploads", uploadRoutes);

// AI routes
app.use("/api/ai", geminiRoutes);

// Authentication routes
app.use("/api/auth", (_req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: "MongoDB is unavailable. Try again when the database is connected.",
    });
  }

  next();
}, authRoutes);

// Employee routes
app.use("/api/employees", (_req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: "MongoDB is unavailable. Check your MONGODB_URI in server/.env.",
    });
  }

  next();
}, employeeRoutes);

// User management routes
app.use("/api/users", (_req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: "MongoDB is unavailable. Please try again later.",
    });
  }

  next();
}, userRoutes);

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err);

  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

// Start server
async function start() {
  if (!process.env.MONGODB_URI) {
    console.error(
      "MONGODB_URI is missing. Check server/.env."
    );
    process.exit(1);
  }

  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error(
      "JWT_SECRET must be at least 32 characters in server/.env."
    );
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`API running at http://localhost:${PORT}`);
  });

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("Connected to MongoDB");
    console.log("Database name:", mongoose.connection.name);
    console.log("Database host:", mongoose.connection.host);
  } catch (error) {
    if (error.name === "MongoServerSelectionError") {
      console.error("MongoDB connection failed.");
      console.error("Check your MongoDB connection and MONGODB_URI.");
    } else {
      console.error("MongoDB connection error:", error);
    }
  }
}

start().catch((error) => {
  console.error("Failed to start API:", error.message);
  process.exit(1);
});