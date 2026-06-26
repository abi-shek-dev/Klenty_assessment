require('dotenv').config();
const app = require('./app');
const { connectDB, getDbStatus } = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    const dbStatus = getDbStatus();
    console.log(`\n🚀 TaskFlow API running on http://localhost:${PORT}`);
    console.log(`📦 Database: ${dbStatus.mode === 'mongodb' ? '✅ MongoDB Connected' : '⚠️  In-Memory (Demo Mode)'}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}\n`);
  });
};

startServer();
