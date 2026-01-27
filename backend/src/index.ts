import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiV1Routes from './api/v1/routes/index.js';
import { errorHandler } from './utils/error_handler.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/v1', apiV1Routes);

app.use(errorHandler);

export default app;