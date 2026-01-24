import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import offerRoutes from './routes/offer_routes.js';
import { seedDatabase } from './database/seed.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

seedDatabase();

app.use('/offers', offerRoutes);

app.get('/health', (req, res) => {
  res.status(200).send('Server is healthy');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});