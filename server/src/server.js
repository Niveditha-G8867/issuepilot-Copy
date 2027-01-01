import authRoutes from './routes/authRoutes.js';
import requireAuth from './middlewares/requireAuth.js';

import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import bugRoutes from './routes/bugRoutes.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';
import { config } from './config/index.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/auth', authRoutes);
app.use('/api/bugs', bugRoutes);
app.use(notFound);
app.use(errorHandler);

async function start() {
  await connectDB();
  const server = app.listen(config.PORT, () =>
    console.log(`Server running on port ${config.PORT}`)
  );

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${config.PORT} is already in use. Stop the other server, or change PORT in server/.env.`);
      process.exit(1);
    }
    throw error;
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});