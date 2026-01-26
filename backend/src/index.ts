import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiV1Routes from './api/v1/routes/index';
import { seedDatabase } from './database/seed.js';
import { errorHandler } from './utils/error_handler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

seedDatabase();

app.use('/api/v1', apiV1Routes);

app.get('/health', (req, res) => {
  res.status(200).json({ message: 'Server is healthy' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

app.use(errorHandler);

export default app;