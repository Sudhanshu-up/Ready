import mongoose from 'mongoose';

const rideSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  captain: { type: mongoose.Schema.Types.ObjectId, ref: 'Captain', default: null },
  pickup: { type: String, required: true, trim: true },
  destination: { type: String, required: true, trim: true },
  distanceKm: { type: Number, required: true },
  fare: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['cash', 'online'], default: 'cash' },
  status: { type: String, enum: ['pending', 'accepted', 'ongoing', 'completed', 'cancelled'], default: 'pending' },
}, { timestamps: true });

export const Ride = mongoose.model('Ride', rideSchema);
