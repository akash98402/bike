
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/**
 * MONGODB CONNECTION LOGIC
 */
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ ERROR: MONGODB_URI is not defined in server/.env');
  process.exit(1);
}

console.log('----------------------------------------------------');
console.log('🌐 DATABASE CONNECTION ATTEMPT');

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 10000,
})
.then(() => {
  console.log('✅ DATABASE: Connected successfully to MongoDB.');
})
.catch(err => {
  console.error('❌ DATABASE: Connection failed.');
  console.error('📝 ERROR DETAIL:', err.message);

  if (err.message.includes('bad auth') || err.message.includes('authentication failed')) {
    console.log('\n🔑 AUTHENTICATION FIX:');
    console.log('1. Ensure username and password in MONGODB_URI are correct.');
    console.log('2. If password contains "@", replace it with "%40" in the URI string.');
    console.log('3. Ensure the user has "readWrite" permissions in Atlas.');
  } else {
    console.log('\n📡 NETWORK FIX:');
    console.log('1. Go to MongoDB Atlas > Network Access.');
    console.log('2. Add "0.0.0.0/0" to allow connections from anywhere (for testing).');
  }
  console.log('----------------------------------------------------');
});

// Routes
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    mode: MONGODB_URI.includes('mongodb+srv') ? 'Cloud/Atlas' : 'Local'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 SERVER: Running on http://localhost:${PORT}`);
  console.log('----------------------------------------------------');
});
