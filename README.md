# 🏠 OhoMan - Service Booking Application

A complete full-stack service booking application where users can find and book verified service providers like electricians, plumbers, cleaners, carpenters, and painters.

##  Live Demo



**GitHub Repository:** [https://github.com/Lekshmi0623/ohoman-app](https://github.com/Lekshmi0623/ohoman-app)

## Features

### User Features
- ✅ **User Authentication** - Signup, Login, Forgot Password
- ✅ **Browse Providers** - View all service providers with ratings
- ✅ **Search & Filter** - Filter by service type, city, and availability
- ✅ **Sort Options** - Sort by rating, distance, and price
- ✅ **Quick View** - Modal popup with provider details
- ✅ **Book Service** - Schedule services with date and location
- ✅ **My Bookings** - Track all your booking history

### Bonus Features
- ⭐ Sort by rating or distance
- ✅ 'Available Now' filter
- 🔐 Login/Signup system
- 📱 Responsive design

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React.js** | Frontend Framework |
| **Node.js** | Backend Runtime |
| **Express.js** | API Framework |
| **MongoDB** | Database |
| **Axios** | API Calls |
| **React Router DOM** | Navigation |
| **CSS3** | Styling |
ohoman-app/
├── backend/
│ ├── models/
│ │ ├── User.js
│ │ ├── Provider.js
│ │ └── Booking.js
│ ├── routes/
│ │ ├── auth.js
│ │ ├── providers.js
│ │ └── bookings.js
│ └── server.js
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── Login.js
│ │ │ ├── Signup.js
│ │ │ ├── Dashboard.js
│ │ │ ├── Booking.js
│ │ │ └── MyBookings.js
│ │ ├── App.js
│ │ └── App.css
│ └── public/
└── README.md

text

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone https://github.com/Lekshmi0623/ohoman-app.git
cd ohoman-app
Step 2: Backend Setup
bash
cd backend
npm install
node server.js
Backend runs on: http://localhost:5000

Step 3: Frontend Setup
bash
cd frontend
npm install
npm start
Frontend runs on: http://localhost:3000

Step 4: Add Sample Data
Visit in your browser: http://localhost:5000/api/add-providers

This will add 40+ sample service providers to your database.

📱 How to Use
Step	Action	Description
1	Sign Up	Create a new account with your email and password
2	Login	Login with your credentials
3	Browse	View all service providers with ratings and prices
4	Filter	Use filters to find specific services by type or city
5	Sort	Sort providers by rating, distance, or price
6	Quick View	Click "Quick View" to see provider details
7	Book	Click "Book Now" to schedule a service
8	Track	View all bookings in "My Bookings" page
🎨 Features in Detail
Filtering Options
Filter	Options
Service Type	Electrician, Plumber, Cleaning, Carpentry, Painting, AC Repair, Appliance Repair, Gardening
City	Kochi, Thiruvananthapuram, Kozhikode, Thrissur, Kottayam, Alappuzha, Kannur, Palakkad
Availability	Available Now only
Sort By	Rating (High to Low), Distance (Nearest First), Price (Low to High), Price (High to Low)
Provider Information Display
✅ Provider name and rating (⭐ out of 5)

✅ Service type with icon

✅ Location and distance from user

✅ Price for service

✅ Contact phone number

✅ Years of experience

✅ Verification badges (Verified Professional, Insurance Covered, Work Guarantee)

🔗 API Endpoints
Method	Endpoint	Description
POST	/api/auth/signup	User registration
POST	/api/auth/login	User login
POST	/api/auth/forgot-password	Password reset request
GET	/api/providers	Get all providers
GET	/api/providers/:id	Get provider by ID
POST	/api/bookings/create	Create new booking
GET	/api/bookings/user/:userId	Get user's bookings
🗄️ Database Schema
User Schema
javascript
{
  name: String,
  email: String,
  password: String,
  createdAt: Date
}
Provider Schema
javascript
{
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
}
Booking Schema
javascript
{
  user: ObjectId,
  provider: ObjectId,
  service: String,
  location: String,
  price: Number,
  status: String,
  bookingDate: Date
}
🌐 Deployment
Deployed URLs
Environment	URL
Frontend	https://ohoman-app.vercel.app
Backend	https://ohoman-backend.onrender.com
Repository	https://github.com/Lekshmi0623/ohoman-app
Local Development URLs
Service	URL
Frontend	http://localhost:3000
Backend API	http://localhost:5000
MongoDB	mongodb://localhost:27017
📸 Screenshots
Login Page
Beautiful light pastel theme login page with email and password fields, show/hide password toggle, and forgot password option.

Signup Page
Registration page with name, email, password, and confirm password fields with validation.

Dashboard
Main page showing all service providers with filters, sort options, and provider cards.

Quick View Modal
Popup modal showing detailed provider information without leaving the page.

Booking Page
Booking confirmation page with location, date selection, price breakdown including GST.

My Bookings Page
List of all user bookings with status, provider details, and booking information.

