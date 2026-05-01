const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  service: {
    type: String,
    required: true,
    enum: ['Electrician', 'Plumber', 'Cleaning', 'Carpentry', 'Painting']
  },
  location: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    default: 4.0
  },
  distance: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  availableNow: {
    type: Boolean,
    default: true
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/150'
  }
}, { timestamps: true });

module.exports = mongoose.model('Provider', providerSchema);