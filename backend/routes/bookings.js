const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Provider = require('../models/Provider');

// CREATE BOOKING
router.post('/create', async (req, res) => {
  try {
    const { userId, providerId, location } = req.body;

    // Find provider details
    const provider = await Provider.findById(providerId);
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    // Create new booking
    const newBooking = new Booking({
      user: userId,
      provider: providerId,
      service: provider.service,
      location: location,
      price: provider.price,
      status: 'confirmed'
    });

    await newBooking.save();

    res.status(201).json({
      message: '🎉 Booking confirmed!',
      booking: newBooking
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// GET ALL BOOKINGS OF A USER
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId })
      .populate('provider', 'name service price rating')
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

module.exports = router;