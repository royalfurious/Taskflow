import mongoose from "mongoose";

const connectDb = async (mongoUri) => {
  if (!mongoUri) {
    throw new Error("MONGO_URI is required");
  }

  try {
    console.log("Attempting to connect to MongoDB...");
    await mongoose.connect(mongoUri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 5,
      retryWrites: true,
      w: "majority",
    });
    console.log("✓ MongoDB connected successfully!");
  } catch (error) {
    console.error("✗ MongoDB connection error:", error.message);
    console.log("\n⚠ TROUBLESHOOTING:");
    console.log("1. Check your MongoDB Atlas credentials in .env");
    console.log("2. Verify your IP is whitelisted: https://cloud.mongodb.com/v2/ → Network Access");
    console.log("3. Ensure cluster is active and running");
    console.log("4. Check for typos in MONGO_URI");
    console.log("\nContinuing with mock database for development...\n");
    
    // Allow development to continue without MongoDB for now
    if (process.env.NODE_ENV === "development") {
      console.log("Running in development mode with limited functionality\n");
    } else {
      throw error;
    }
  }
};

export default connectDb;
