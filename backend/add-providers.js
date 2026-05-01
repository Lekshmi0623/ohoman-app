const mongoose = require('mongoose');
const Provider = require('./models/Provider');

// IMPORTANT: Replace with your actual MongoDB connection string
const MONGO_URI = 'mongodb://ohoman:ohoman123@cluster0-shard-00-00.lokgspr.mongodb.net:27017,cluster0-shard-00-01.lokgspr.mongodb.net:27017,cluster0-shard-00-02.lokgspr.mongodb.net:27017/?ssl=true&replicaSet=atlas-lokgspr-shard-0&authSource=admin&retryWrites=true&w=majority';

const providers = [
  // ========== KOCHI (Cochin) - 15 Providers ==========
  // Electricians in Kochi
  {
    name: 'Rajesh Electrician',
    service: 'Electrician',
    location: 'Kochi',
    city: 'Kochi',
    area: 'Edappally',
    rating: 4.8,
    distance: 2.5,
    price: 500,
    availableNow: true,
    experience: '8 years',
    phone: '+91 9876543210'
  },
  {
    name: 'Power Solutions Kochi',
    service: 'Electrician',
    location: 'Kochi',
    city: 'Kochi',
    area: 'Kakkanad',
    rating: 4.9,
    distance: 1.8,
    price: 600,
    availableNow: true,
    experience: '12 years',
    phone: '+91 9876543211'
  },
  {
    name: '24/7 Electrical Services',
    service: 'Electrician',
    location: 'Kochi',
    city: 'Kochi',
    area: 'Vytilla',
    rating: 4.7,
    distance: 3.2,
    price: 450,
    availableNow: false,
    experience: '5 years',
    phone: '+91 9876543212'
  },

  // Plumbers in Kochi
  {
    name: 'Suresh Plumber Kochi',
    service: 'Plumber',
    location: 'Kochi',
    city: 'Kochi',
    area: 'Marine Drive',
    rating: 4.5,
    distance: 1.2,
    price: 400,
    availableNow: true,
    experience: '10 years',
    phone: '+91 9876543213'
  },
  {
    name: 'Quick Flow Plumbing',
    service: 'Plumber',
    location: 'Kochi',
    city: 'Kochi',
    area: 'Aluva',
    rating: 4.8,
    distance: 2.0,
    price: 500,
    availableNow: true,
    experience: '7 years',
    phone: '+91 9876543214'
  },
  {
    name: 'Royal Plumbing Services',
    service: 'Plumber',
    location: 'Kochi',
    city: 'Kochi',
    area: 'Tripunithura',
    rating: 4.4,
    distance: 3.5,
    price: 350,
    availableNow: true,
    experience: '15 years',
    phone: '+91 9876543215'
  },

  // Cleaning in Kochi
  {
    name: 'Clean Masters Kochi',
    service: 'Cleaning',
    location: 'Kochi',
    city: 'Kochi',
    area: 'Panampilly Nagar',
    rating: 4.9,
    distance: 3.0,
    price: 800,
    availableNow: true,
    experience: '6 years',
    phone: '+91 9876543216'
  },
  {
    name: 'Sparkle Clean',
    service: 'Cleaning',
    location: 'Kochi',
    city: 'Kochi',
    area: 'Kalamassery',
    rating: 4.7,
    distance: 2.2,
    price: 700,
    availableNow: true,
    experience: '4 years',
    phone: '+91 9876543217'
  },

  // ========== THIRUVANANTHAPURAM - 10 Providers ==========
  {
    name: 'Capital Electricians',
    service: 'Electrician',
    location: 'Thiruvananthapuram',
    city: 'Thiruvananthapuram',
    area: 'Kowdiar',
    rating: 4.7,
    distance: 1.5,
    price: 550,
    availableNow: true,
    experience: '9 years',
    phone: '+91 9876543218'
  },
  {
    name: 'Trivandrum Plumbers',
    service: 'Plumber',
    location: 'Thiruvananthapuram',
    city: 'Thiruvananthapuram',
    area: 'Statue',
    rating: 4.6,
    distance: 2.0,
    price: 450,
    availableNow: true,
    experience: '11 years',
    phone: '+91 9876543219'
  },
  {
    name: 'Clean City Services',
    service: 'Cleaning',
    location: 'Thiruvananthapuram',
    city: 'Thiruvananthapuram',
    area: 'Pattoor',
    rating: 4.8,
    distance: 2.5,
    price: 750,
    availableNow: true,
    experience: '5 years',
    phone: '+91 9876543220'
  },
  {
    name: 'Wood Craft Trivandrum',
    service: 'Carpentry',
    location: 'Thiruvananthapuram',
    city: 'Thiruvananthapuram',
    area: 'Vellayambalam',
    rating: 4.5,
    distance: 3.0,
    price: 650,
    availableNow: false,
    experience: '12 years',
    phone: '+91 9876543221'
  },
  {
    name: 'Color Splash TVM',
    service: 'Painting',
    location: 'Thiruvananthapuram',
    city: 'Thiruvananthapuram',
    area: 'Sreekaryam',
    rating: 4.9,
    distance: 1.8,
    price: 1100,
    availableNow: true,
    experience: '8 years',
    phone: '+91 9876543222'
  },

  // ========== KOZHIKODE (Calicut) - 10 Providers ==========
  {
    name: 'Calicut Electricians',
    service: 'Electrician',
    location: 'Kozhikode',
    city: 'Kozhikode',
    area: 'Mavoor Road',
    rating: 4.6,
    distance: 1.2,
    price: 480,
    availableNow: true,
    experience: '7 years',
    phone: '+91 9876543223'
  },
  {
    name: 'Malabar Plumbing',
    service: 'Plumber',
    location: 'Kozhikode',
    city: 'Kozhikode',
    area: 'Beypore',
    rating: 4.7,
    distance: 2.8,
    price: 420,
    availableNow: true,
    experience: '9 years',
    phone: '+91 9876543224'
  },
  {
    name: 'Clean Coast Services',
    service: 'Cleaning',
    location: 'Kozhikode',
    city: 'Kozhikode',
    area: 'Kannur Road',
    rating: 4.5,
    distance: 3.2,
    price: 680,
    availableNow: true,
    experience: '4 years',
    phone: '+91 9876543225'
  },
  {
    name: 'Wood Art Calicut',
    service: 'Carpentry',
    location: 'Kozhikode',
    city: 'Kozhikode',
    area: 'Kuttichira',
    rating: 4.8,
    distance: 1.5,
    price: 580,
    availableNow: true,
    experience: '14 years',
    phone: '+91 9876543226'
  },

  // ========== THRISSUR - 8 Providers ==========
  {
    name: 'Thrissur Electrics',
    service: 'Electrician',
    location: 'Thrissur',
    city: 'Thrissur',
    area: 'Swaraj Round',
    rating: 4.5,
    distance: 1.0,
    price: 520,
    availableNow: true,
    experience: '6 years',
    phone: '+91 9876543227'
  },
  {
    name: 'Plumbing Pro Thrissur',
    service: 'Plumber',
    location: 'Thrissur',
    city: 'Thrissur',
    area: 'Kokkalai',
    rating: 4.4,
    distance: 2.2,
    price: 380,
    availableNow: true,
    experience: '8 years',
    phone: '+91 9876543228'
  },
  {
    name: 'Clean Temple City',
    service: 'Cleaning',
    location: 'Thrissur',
    city: 'Thrissur',
    area: 'Punkunnam',
    rating: 4.6,
    distance: 1.8,
    price: 720,
    availableNow: false,
    experience: '3 years',
    phone: '+91 9876543229'
  },

  // ========== ALLEPPEY (Alappuzha) - 6 Providers ==========
  {
    name: 'Backwater Electric',
    service: 'Electrician',
    location: 'Alappuzha',
    city: 'Alappuzha',
    area: 'Mullackal',
    rating: 4.3,
    distance: 1.5,
    price: 450,
    availableNow: true,
    experience: '5 years',
    phone: '+91 9876543230'
  },
  {
    name: 'Alleppey Plumbers',
    service: 'Plumber',
    location: 'Alappuzha',
    city: 'Alappuzha',
    area: 'Beach Road',
    rating: 4.4,
    distance: 2.0,
    price: 350,
    availableNow: true,
    experience: '6 years',
    phone: '+91 9876543231'
  },
  {
    name: 'Houseboat Cleaners',
    service: 'Cleaning',
    location: 'Alappuzha',
    city: 'Alappuzha',
    area: 'Finishing Point',
    rating: 4.7,
    distance: 3.0,
    price: 650,
    availableNow: true,
    experience: '4 years',
    phone: '+91 9876543232'
  },

  // ========== KOTTAYAM - 6 Providers ==========
  {
    name: 'Kottayam Electric',
    service: 'Electrician',
    location: 'Kottayam',
    city: 'Kottayam',
    area: 'Baker Junction',
    rating: 4.6,
    distance: 1.2,
    price: 480,
    availableNow: true,
    experience: '7 years',
    phone: '+91 9876543233'
  },
  {
    name: 'Plumbing Solutions KTM',
    service: 'Plumber',
    location: 'Kottayam',
    city: 'Kottayam',
    area: 'Collectorate',
    rating: 4.5,
    distance: 2.5,
    price: 400,
    availableNow: true,
    experience: '9 years',
    phone: '+91 9876543234'
  },
  {
    name: 'Clean Kottayam',
    service: 'Cleaning',
    location: 'Kottayam',
    city: 'Kottayam',
    area: 'CMS College',
    rating: 4.8,
    distance: 1.8,
    price: 700,
    availableNow: false,
    experience: '5 years',
    phone: '+91 9876543235'
  },

  // ========== KANNUR - 5 Providers ==========
  {
    name: 'Kannur Electricians',
    service: 'Electrician',
    location: 'Kannur',
    city: 'Kannur',
    area: 'Fort Road',
    rating: 4.4,
    distance: 1.0,
    price: 470,
    availableNow: true,
    experience: '6 years',
    phone: '+91 9876543236'
  },
  {
    name: 'Malabar Plumbers',
    service: 'Plumber',
    location: 'Kannur',
    city: 'Kannur',
    area: 'Payyambalam',
    rating: 4.5,
    distance: 2.2,
    price: 390,
    availableNow: true,
    experience: '8 years',
    phone: '+91 9876543237'
  },

  // ========== PATHANAMTHITTA - 4 Providers ==========
  {
    name: 'Sabari Electric',
    service: 'Electrician',
    location: 'Pathanamthitta',
    city: 'Pathanamthitta',
    area: 'Central Junction',
    rating: 4.3,
    distance: 1.2,
    price: 440,
    availableNow: true,
    experience: '5 years',
    phone: '+91 9876543238'
  },
  {
    name: 'Plumb Pathanamthitta',
    service: 'Plumber',
    location: 'Pathanamthitta',
    city: 'Pathanamthitta',
    area: 'Tiruvalla',
    rating: 4.2,
    distance: 3.0,
    price: 360,
    availableNow: true,
    experience: '4 years',
    phone: '+91 9876543239'
  }
];

async function addProviders() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing providers
    const deleted = await Provider.deleteMany({});
    console.log(`🗑️  Deleted ${deleted.deletedCount} existing providers`);
    
    // Insert new providers
    const inserted = await Provider.insertMany(providers);
    console.log(`✅ Added ${inserted.length} providers successfully!\n`);
    
    // Show summary by city
    const citySummary = {};
    inserted.forEach(p => {
      citySummary[p.city] = (citySummary[p.city] || 0) + 1;
    });
    
    console.log('📊 Summary by City:');
    Object.entries(citySummary).forEach(([city, count]) => {
      console.log(`   • ${city}: ${count} providers`);
    });
    
    // Show summary by service type
    console.log('\n📊 Summary by Service Type:');
    const serviceSummary = {};
    inserted.forEach(p => {
      serviceSummary[p.service] = (serviceSummary[p.service] || 0) + 1;
    });
    Object.entries(serviceSummary).forEach(([service, count]) => {
      console.log(`   • ${service}: ${count} providers`);
    });
    
    // Show total count
    console.log(`\n🎉 TOTAL PROVIDERS ADDED: ${inserted.length}`);
    
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Make sure your MongoDB connection string is correct!');
    process.exit(1);
  }
}

addProviders();