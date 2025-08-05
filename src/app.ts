import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { specs } from './utils/swagger';

// Import middleware
import corsMiddleware from '@/middleware/cors';

// Import routes
import authRoutes from '@/routes/auth';
import userRoutes from '@/routes/users';
import personRoutes from '@/routes/people';
import choreRoutes from '@/routes/chores';
import timezoneRoutes from '@/routes/timezones';
import assignmentRoutes from '@/routes/assignments';
import rosterRoutes from '@/routes/roster';
import abilitiesRoutes from '@/routes/abilities';

// Load environment variables
dotenv.config();

const app = express();

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    error: 'Too many requests from this IP, please try again later.'
  }
});
app.use('/api/', limiter);

// General middleware
app.use(compression());
app.use(morgan('combined'));
app.use(corsMiddleware);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Family Chores API is running',
    timestamp: new Date().toISOString(),
    port: process.env.PORT || 4001
  });
});
// Swagger Documentation
/**
 * @swagger
 * /:
 *   get:
 *     summary: Welcome message
 *     description: Returns a welcome message for the Family Chores API
 *     responses:
 *       200:
 *         description: Welcome message
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Welcome to Family Chores API"
 *                 version:
 *                   type: string
 *                   example: "1.0.0"
 *                 documentation:
 *                   type: string
 *                   example: "/api-docs"
 */
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Family Chores API',
    version: '1.0.0',
    documentation: '/api-docs',
    endpoints: {
      health: '/health',
      people: '/api/people',
      chores: '/api/chores',
      timezones: '/api/timezones',
      assignments: '/api/assignments'
    }
  });
});

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  explorer: true,
  customSiteTitle: 'Family Chores API Documentation',
  customCss: '.swagger-ui .topbar { display: none }',
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true
  }
}));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/people', personRoutes);
app.use('/api/chores', choreRoutes);
app.use('/api/timezones', timezoneRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/roster', rosterRoutes);
app.use('/api/abilities', abilitiesRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Global error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

export default app;
