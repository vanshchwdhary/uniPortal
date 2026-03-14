const mongoose = require("mongoose");

let memoryServer = null;

const connectDB = async () => {
  const useInMemory =
    String(process.env.USE_INMEMORY_DB || "").toLowerCase() === "true" ||
    process.env.USE_INMEMORY_DB === "1";

  try {
    let mongoUri = process.env.MONGO_URI;

    if (useInMemory) {
      const { MongoMemoryServer } = require("mongodb-memory-server");
      memoryServer = await MongoMemoryServer.create();
      mongoUri = memoryServer.getUri();
      console.log("Using in-memory MongoDB instance.");
    }

    if (!mongoUri) {
      throw new Error("MONGO_URI is not set (or enable USE_INMEMORY_DB=true)");
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    throw err;
  }
};

module.exports = connectDB;
