import express from 'express';
import { authCaptain, authUser } from '../middlewares/auth.middleware.js';
import { acceptRide, availableRides, captainHistory, createRide, getFare, nearbyCaptains, updateRideStatus, userHistory } from '../controllers/ride.controller.js';

const router = express.Router();
router.get('/fare', authUser, getFare);
router.post('/create', authUser, createRide);
router.get('/nearby-captains', authUser, nearbyCaptains);
router.get('/user/history', authUser, userHistory);
router.get('/available', authCaptain, availableRides);
router.get('/captain/history', authCaptain, captainHistory);
router.patch('/:id/accept', authCaptain, acceptRide);
router.patch('/:id/status', authCaptain, updateRideStatus);
export default router;
