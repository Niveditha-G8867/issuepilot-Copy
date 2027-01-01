import mongoose from 'mongoose';
import { config } from './index.js';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Could not connect to MongoDB: ${error.message}`);
    console.error('Start MongoDB locally, or set MONGODB_URI in server/.env to your Atlas connection string.');
    process.exit(1);
  }
};

export default connectDB;
