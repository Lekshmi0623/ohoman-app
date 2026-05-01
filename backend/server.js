const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// USE LOCAL MONGODB
const MONGO_URI = 'mongodb://localhost:27017/ohoman_db';
const PORT = 5000;

// Define Provider Schema
const providerSchema = new mongoose.Schema({
  name: String,
  service: String,
  location: String,
  city: String,
  rating: Number,
  distance: Number,
  price: Number,
  availableNow: Boolean,
  phone: String,
  experience: String
});

const Provider = mongoose.model('Provider', providerSchema);

// Define User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// Define Booking Schema
const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider' },
  service: String,
  location: String,
  price: Number,
  status: String,
  bookingDate: Date
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);

// Route to add 50+ providers
app.get('/api/add-providers', async (req, res) => {
  try {
    const providers = [
      // KOCHI Providers
      { name: 'Rajesh Kumar - Master Electrician', service: 'Electrician', location: 'Kochi', city: 'Kochi', rating: 4.8, distance: 2.5, price: 500, availableNow: true, phone: '+91 9876543210', experience: '8 years' },
      { name: 'Power Solutions Kerala', service: 'Electrician', location: 'Kochi', city: 'Kochi', rating: 4.9, distance: 1.8, price: 600, availableNow: true, phone: '+91 9876543211', experience: '12 years' },
      { name: 'Suresh Plumber & Sons', service: 'Plumber', location: 'Kochi', city: 'Kochi', rating: 4.5, distance: 1.2, price: 400, availableNow: true, phone: '+91 9876543212', experience: '10 years' },
      { name: 'Quick Flow Plumbing', service: 'Plumber', location: 'Kochi', city: 'Kochi', rating: 4.8, distance: 2.0, price: 500, availableNow: true, phone: '+91 9876543213', experience: '7 years' },
      { name: 'Clean Masters Kochi', service: 'Cleaning', location: 'Kochi', city: 'Kochi', rating: 4.9, distance: 3.0, price: 800, availableNow: true, phone: '+91 9876543214', experience: '6 years' },
      { name: 'Sparkle Clean Services', service: 'Cleaning', location: 'Kochi', city: 'Kochi', rating: 4.7, distance: 2.2, price: 700, availableNow: true, phone: '+91 9876543215', experience: '4 years' },
      { name: 'Wood Experts Kerala', service: 'Carpentry', location: 'Kochi', city: 'Kochi', rating: 4.6, distance: 4.5, price: 600, availableNow: true, phone: '+91 9876543216', experience: '11 years' },
      { name: 'Creative Carpentry Works', service: 'Carpentry', location: 'Kochi', city: 'Kochi', rating: 4.9, distance: 2.8, price: 750, availableNow: true, phone: '+91 9876543217', experience: '9 years' },
      { name: 'Paint Pro Kochi', service: 'Painting', location: 'Kochi', city: 'Kochi', rating: 4.7, distance: 2.0, price: 1000, availableNow: true, phone: '+91 9876543218', experience: '7 years' },
      { name: 'Color Splash Painters', service: 'Painting', location: 'Kochi', city: 'Kochi', rating: 4.8, distance: 1.5, price: 1200, availableNow: true, phone: '+91 9876543219', experience: '5 years' },
      
      // THIRUVANANTHAPURAM
      { name: 'Capital City Electricians', service: 'Electrician', location: 'Thiruvananthapuram', city: 'Thiruvananthapuram', rating: 4.7, distance: 1.5, price: 550, availableNow: true, phone: '+91 9876543220', experience: '9 years' },
      { name: 'Trivandrum Plumbing Co', service: 'Plumber', location: 'Thiruvananthapuram', city: 'Thiruvananthapuram', rating: 4.6, distance: 2.0, price: 450, availableNow: true, phone: '+91 9876543221', experience: '11 years' },
      { name: 'Clean City Services', service: 'Cleaning', location: 'Thiruvananthapuram', city: 'Thiruvananthapuram', rating: 4.8, distance: 2.5, price: 750, availableNow: true, phone: '+91 9876543222', experience: '5 years' },
      { name: 'Rainbow Painters', service: 'Painting', location: 'Thiruvananthapuram', city: 'Thiruvananthapuram', rating: 4.9, distance: 1.8, price: 1100, availableNow: true, phone: '+91 9876543223', experience: '8 years' },
      
      // KOZHIKODE
      { name: 'Calicut Electricians', service: 'Electrician', location: 'Kozhikode', city: 'Kozhikode', rating: 4.6, distance: 1.2, price: 480, availableNow: true, phone: '+91 9876543224', experience: '7 years' },
      { name: 'Malabar Plumbing', service: 'Plumber', location: 'Kozhikode', city: 'Kozhikode', rating: 4.7, distance: 2.8, price: 420, availableNow: true, phone: '+91 9876543225', experience: '9 years' },
      { name: 'Clean Coast Services', service: 'Cleaning', location: 'Kozhikode', city: 'Kozhikode', rating: 4.5, distance: 3.2, price: 680, availableNow: true, phone: '+91 9876543226', experience: '4 years' },
      { name: 'Wood Art Calicut', service: 'Carpentry', location: 'Kozhikode', city: 'Kozhikode', rating: 4.8, distance: 1.5, price: 580, availableNow: true, phone: '+91 9876543227', experience: '14 years' },
      
      // THRISSUR
      { name: 'Thrissur Electrics', service: 'Electrician', location: 'Thrissur', city: 'Thrissur', rating: 4.5, distance: 1.0, price: 520, availableNow: true, phone: '+91 9876543228', experience: '6 years' },
      { name: 'Plumbing Pro Thrissur', service: 'Plumber', location: 'Thrissur', city: 'Thrissur', rating: 4.4, distance: 2.2, price: 380, availableNow: true, phone: '+91 9876543229', experience: '8 years' },
      { name: 'Clean Temple City', service: 'Cleaning', location: 'Thrissur', city: 'Thrissur', rating: 4.6, distance: 1.8, price: 720, availableNow: true, phone: '+91 9876543230', experience: '3 years' },
      
      // KOTTAYAM
      { name: 'Kottayam Electric', service: 'Electrician', location: 'Kottayam', city: 'Kottayam', rating: 4.6, distance: 1.2, price: 480, availableNow: true, phone: '+91 9876543231', experience: '7 years' },
      { name: 'Plumbing Solutions KTM', service: 'Plumber', location: 'Kottayam', city: 'Kottayam', rating: 4.5, distance: 2.5, price: 400, availableNow: true, phone: '+91 9876543232', experience: '9 years' },
      { name: 'Clean Kottayam', service: 'Cleaning', location: 'Kottayam', city: 'Kottayam', rating: 4.8, distance: 1.8, price: 700, availableNow: true, phone: '+91 9876543233', experience: '5 years' },
      
      // ALAPPUZHA
      { name: 'Backwater Electric', service: 'Electrician', location: 'Alappuzha', city: 'Alappuzha', rating: 4.3, distance: 1.5, price: 450, availableNow: true, phone: '+91 9876543234', experience: '5 years' },
      { name: 'Alleppey Plumbers', service: 'Plumber', location: 'Alappuzha', city: 'Alappuzha', rating: 4.4, distance: 2.0, price: 350, availableNow: true, phone: '+91 9876543235', experience: '6 years' },
      { name: 'Houseboat Cleaners', service: 'Cleaning', location: 'Alappuzha', city: 'Alappuzha', rating: 4.7, distance: 3.0, price: 650, availableNow: true, phone: '+91 9876543236', experience: '4 years' }
    ];

    await Provider.deleteMany({});
    const result = await Provider.insertMany(providers);
    
    res.json({ 
      message: 'Success', 
      count: result.length,
      providers: result 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET all providers - RETURNS ARRAY DIRECTLY
app.get('/api/providers', async (req, res) => {
  try {
    const { service, city, availableNow } = req.query;
    let filter = {};
    if (service) filter.service = service;
    if (city) filter.city = city;
    if (availableNow === 'true') filter.availableNow = true;
    
    const providers = await Provider.find(filter);
    // Return array directly, not an object
    res.json(providers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET provider by ID
app.get('/api/providers/:id', async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id);
    if (!provider) return res.status(404).json({ message: 'Provider not found' });
    res.json(provider);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SIGNUP route
// SIGNUP route - Fixed to return user data properly
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered!' });
    }
    
    // Create new user
    const newUser = new User({ 
      name, 
      email, 
      password 
    });
    
    await newUser.save();
    
    // Return user data immediately for auto-login
    res.status(201).json({ 
      success: true,
      message: 'Signup successful!', 
      user: { 
        id: newUser._id, 
        name: newUser.name, 
        email: newUser.email 
      } 
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// CREATE BOOKING
app.post('/api/bookings/create', async (req, res) => {
  try {
    const { userId, providerId, location, bookingDate } = req.body;
    
    const provider = await Provider.findById(providerId);
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }
    
    const newBooking = new Booking({
      user: userId,
      provider: providerId,
      service: provider.service,
      location: location,
      price: provider.price,
      status: 'confirmed',
      bookingDate: bookingDate || new Date()
    });
    
    await newBooking.save();
    
    res.status(201).json({ 
      message: '🎉 Booking confirmed!', 
      booking: newBooking 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET USER BOOKINGS
app.get('/api/bookings/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId })
      .populate('provider', 'name service price rating');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// LOGIN route
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user by email
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Check password (since we're not hashing for demo, direct comparison)
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Login successful
    res.status(200).json({
      message: 'Login successful!',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});
// FORGOT PASSWORD route
app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    
    // Check if user exists
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).json({ message: 'Email not found' });
    }
    
    // In a real app, you would send an email with reset link
    // For demo, we'll just return success
    res.json({ 
      message: 'Password reset link sent to your email!',
      demo: true
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Local MongoDB Connected Successfully!');
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`\n🎯 OPEN THIS LINK TO ADD PROVIDERS:`);
      console.log(`👉 http://localhost:${PORT}/api/add-providers\n`);
    });
  })
  .catch((err) => {
    console.log('❌ Connection failed:', err.message);
  });