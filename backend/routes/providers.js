const express = require('express');
const router = express.Router();
const Provider = require('../models/Provider');

// GET ALL PROVIDERS
router.get('/', async (req, res) => {
  try {
    const { service, sortBy, availableNow } = req.query;

    let filter = {};

    // Filter by service
    if (service) {
      filter.service = service;
    }

    // Filter by availability
    if (availableNow === 'true') {
      filter.availableNow = true;
    }

    let providers = await Provider.find(filter);

    // Sort by rating or distance
    if (sortBy === 'rating') {
      providers = providers.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'distance') {
      providers = providers.sort((a, b) => a.distance - b.distance);
    }

    res.status(200).json(providers);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// GET SINGLE PROVIDER
router.get('/:id', async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id);
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }
    res.status(200).json(provider);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// ADD PROVIDER (for testing)
router.post('/add', async (req, res) => {
  try {
    const provider = new Provider(req.body);
    await provider.save();
    res.status(201).json({ message: 'Provider added!', provider });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

module.exports = router;