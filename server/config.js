import mongoose from "mongoose";

const MONGO_URL = "mongodb://127.0.0.1:27017/coffeeDB";

export async function connectDB() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ Connected to local MongoDB (coffeeDB)");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
    throw err;
  }
}
