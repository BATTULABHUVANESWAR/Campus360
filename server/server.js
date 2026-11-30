
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const { protect, authorize } = require('./middleware/authMiddleware');

const app = express();
const allowedOrigins = [
  'http://localhost:5173',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error('Not allowed by CORS'));
  }
}));

app.use(express.json());
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'College 360 API is running!'
  });
});


// Test: Any logged-in user
app.get('/api/test/protected', protect, (req, res) => {
  res.json({
    message: 'You are authenticated!',
    user: req.user
  });
});

// Test: Admin only
app.get(
  '/api/test/admin',
  protect,
  authorize('Admin'),
  (req, res) => {
    res.json({
      message: 'Welcome, Admin!'
    });
  }
);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
