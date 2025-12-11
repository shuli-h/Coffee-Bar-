import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  time: { type: String, required: true },
});

export const Reservation = mongoose.model("Reservation", reservationSchema);
