const mongoose = require('mongoose');
const inMemoryDb = require('../database/inMemoryDb');

let dbStatus = { mode: 'none', connected: false };

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    dbStatus = { mode: 'mongodb', connected: true };
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.warn('⚠️  MongoDB connection failed:', err.message);
    console.warn('🔄 Switching to In-Memory database (Demo Mode)...');
    inMemoryDb.init();
    dbStatus = { mode: 'in-memory', connected: true, demo: true };
  }
};

const getDbStatus = () => dbStatus;

const isUsingMongoDB = () => dbStatus.mode === 'mongodb';

module.exports = { connectDB, getDbStatus, isUsingMongoDB };
