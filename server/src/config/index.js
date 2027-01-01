import 'dotenv/config';

export const config = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/issuepilot',
  NODE_ENV: process.env.NODE_ENV || 'development',
};
