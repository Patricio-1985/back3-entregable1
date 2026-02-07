import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json());

// Rutas
import mocksRouter from './routes/mocks.router.js';
app.use('/api/mocks', mocksRouter);

// Exportar app para usar en index.js
export default app;