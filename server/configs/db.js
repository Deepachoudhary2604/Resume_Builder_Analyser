import mongoose from "mongoose";
import { MongoMemoryServer } from 'mongodb-memory-server';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected successfully");
  });

  try {
    if (uri) {
      await mongoose.connect(uri);
      return;
    }

    console.warn("MONGODB_URI is not defined. Falling back to local MongoDB.");
    await mongoose.connect("mongodb://localhost:27017/resume_builder");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    console.warn('Attempting to start an in-memory MongoDB instance for development...');
    try {
      const mongod = await MongoMemoryServer.create();
      const memUri = mongod.getUri();
      await mongoose.connect(memUri);
      console.log('Connected to in-memory MongoDB');
    } catch (memErr) {
      console.error('Failed to start in-memory MongoDB:', memErr);
      // Do not exit; let the caller decide. Throw so callers know connection failed.
      throw memErr;
    }
  }
};

export default connectDB;