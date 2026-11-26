// server.js - ONLY MongoDB Atlas - No db.json fallback
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const dns = require('dns');

// Fix querySrv ENOTFOUND _mongodb._tcp.cluster0.chvfk9y.mongodb.net
dns.setDefaultResultOrder('ipv4first');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// MongoDB ONLY - No fallback
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('❌ MONGO_URI missing in .env');
  process.exit(1);
}

// Schemas
const destinationSchema = new mongoose.Schema({
  title: String, location: String, description: String,
  season: String, type: String,
  destImages: [String], hotelImages: [String],
  hotelPackages: [String], highlights: [Object],
  price: String, rating: String,
}, { timestamps: true, strict: false });

const userSchema = new mongoose.Schema({
  name: String, email: String, password: String, role: String,
}, { timestamps: true, strict: false });

const bookingSchema = new mongoose.Schema({
  destinationId: String, destinationTitle: String,
  userEmail: String, userName: String,
  checkIn: String, checkOut: String,
  guests: Number, package: String, price: String,
  status: String, hotel: String,
}, { timestamps: true, strict: false });

const Destination = mongoose.model('Destination', destinationSchema);
const User = mongoose.model('User', userSchema);
const Booking = mongoose.model('Booking', bookingSchema);

// Routes - MongoDB only
app.get('/api/destinations', async (req, res) => {
  const data = await Destination.find().sort({ createdAt: -1 });
  res.json(data);
});

app.post('/api/destinations', async (req, res) => {
  const doc = await Destination.create(req.body);
  res.json(doc);
});

app.delete('/api/destinations/:id', async (req, res) => {
  await Destination.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

app.get('/api/auth/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.post('/api/auth/users', async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || user.password !== password) return res.status(401).json({ message: 'Invalid' });
  res.json(user);
});

app.post('/api/auth/admin-login', async (req, res) => {
  const { code } = req.body;
  const valid = ['path123', 'peak123', 'peak123path123', 'admin123'];
  if (valid.includes(code?.toLowerCase()) || code?.includes('path123')) {
    return res.json({ role: 'admin', name: 'Admin', email: 'admin@peakpathway.com' });
  }
  res.status(401).json({ message: 'Invalid code' });
});

app.get('/api/bookings', async (req, res) => {
  const { email } = req.query;
  if (email) {
    const data = await Booking.find({ userEmail: email }).sort({ createdAt: -1 });
    return res.json(data);
  }
  const data = await Booking.find().sort({ createdAt: -1 });
  res.json(data);
});

app.post('/api/bookings', async (req, res) => {
  const booking = await Booking.create(req.body);
  res.json(booking);
});

app.get('/', (req, res) => res.json({ status: 'Backend MongoDB only', mongo: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

// Connect - Force IPv4, Fix querySrv
mongoose.connect(MONGO_URI, { family: 4, serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log('✅ MongoDB Atlas connected - ONLY MongoDB mode');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, '0.0.0.0', () => console.log(`✅ Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.error('💡 Fix: 1) Add 0.0.0.0/0 to Atlas IP Whitelist');
    console.error('💡 2) Check MONGO_URI in .env');
    console.error('💡 3) Use non-SRV URI if SRV fails');
    process.exit(1);
  });