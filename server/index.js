import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config.js";
import { Reservation } from "./models.js";

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());

app.post("/api/reservations", async (req, res) => {
  try {
    const { fullName, phone, time } = req.body;

    if (!fullName || !phone || !time) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const newReservation = await Reservation.create({ fullName, phone, time });
    console.log("📩 Reservation saved:", newReservation);

    res.status(201).json({
      message: "Reservation saved successfully!",
      data: newReservation,
    });
  } catch (err) {
    console.error("❌ Error saving reservation:", err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 4000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
});
