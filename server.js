import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import businessRoutes from './src/routes/businessRoutes.js';
import customerRoutes from './src/routes/customerRoutes.js';
import statsRoutes from './src/routes/statsRoutes.js';
import { errorHandler, notFound } from './src/middleware/errorHandler.js';
import { startBackgroundJob } from './src/services/backgroundJob.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'ReputeAI API'
  });
});

// Routes
app.use('/api', businessRoutes);
app.use('/api', customerRoutes);
app.use('/api', statsRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ReputeAI Server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  
  // Start background job
  startBackgroundJob();
});

export default app;