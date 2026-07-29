import { Ride } from '../models/ride.model.js';
import { Captain } from '../models/captain.model.js';

function calculateFare(pickup, destination) {
  const distanceKm = Math.max(2, Math.min(25, Math.abs(pickup.length - destination.length) + 4));
  return { distanceKm, fare: Math.round(50 + distanceKm * 14) };
}

export function getFare(req, res) {
  const { pickup, destination } = req.query;
  if (!pickup?.trim() || !destination?.trim()) return res.status(400).json({ message: 'Pickup and destination are required' });
  res.json(calculateFare(pickup, destination));
}

export async function createRide(req, res) {
  const { pickup, destination, paymentMethod = 'cash' } = req.body;
  if (!pickup?.trim() || !destination?.trim()) return res.status(400).json({ message: 'Pickup and destination are required' });
  const ride = await Ride.create({ user: req.user._id, pickup, destination, paymentMethod, ...calculateFare(pickup, destination) });
  res.status(201).json({ ride });
}

export async function userHistory(req, res) {
  const rides = await Ride.find({ user: req.user._id }).populate('captain', 'fullname vehicle').sort({ createdAt: -1 });
  res.json({ rides });
}

export async function nearbyCaptains(_, res) {
  const captains = await Captain.find({ status: 'active' }).select('fullname vehicle status').limit(10);
  res.json({ captains });
}

export async function availableRides(_, res) {
  const rides = await Ride.find({ status: 'pending' }).populate('user', 'fullname email').sort({ createdAt: -1 });
  res.json({ rides });
}

export async function captainHistory(req, res) {
  const rides = await Ride.find({ captain: req.captain._id }).populate('user', 'fullname email').sort({ createdAt: -1 });
  res.json({ rides });
}

export async function acceptRide(req, res) {
  const ride = await Ride.findOneAndUpdate({ _id: req.params.id, status: 'pending' }, { captain: req.captain._id, status: 'accepted' }, { new: true }).populate('user', 'fullname email');
  if (!ride) return res.status(409).json({ message: 'This ride is no longer available' });
  res.json({ ride });
}

export async function updateRideStatus(req, res) {
  const { status } = req.body;
  if (!['ongoing', 'completed', 'cancelled'].includes(status)) return res.status(400).json({ message: 'Invalid ride status' });
  const ride = await Ride.findOneAndUpdate({ _id: req.params.id, captain: req.captain._id, status: { $in: ['accepted', 'ongoing'] } }, { status }, { new: true });
  if (!ride) return res.status(404).json({ message: 'Ride not found' });
  res.json({ ride });
}
