import express from 'express';
import cors from 'cors'
import { connectDB } from './config/db.js';
import { config } from 'dotenv';
import indexRoutes from './routes/index.js';
import morgan from 'morgan';
import logger from './utils/logger.js'

const app = express();

config();
connectDB();

app.use(morgan('dev', {
  stream: {
    write: (message) => logger.info(message.trim())
  }
}));

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api', indexRoutes);
// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'API running' });
});

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
