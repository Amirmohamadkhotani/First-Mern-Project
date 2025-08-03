// backend/src/config/db.js
import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

export const connectDb = async () => {
  try {
    const uri = process.env.MONGO_URI;
    console.log("Connecting to MongoDB URI:", uri);

    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};
