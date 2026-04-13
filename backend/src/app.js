import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import { apiRouter } from './routes/index.js';

export const app = express();

const isOriginAllowed = (origin = '') => {
  if (!origin) {
    return true;
  }

  if (env.allowVercelPreviews && origin.endsWith('.vercel.app')) {
    return true;
  }

  return env.clientOrigins.includes(origin);
};

app.use(
  cors({
    origin: (origin, callback) => {
      if (isOriginAllowed(origin)) {
        return callback(null, true);
      }

      callback(new Error('Origen no permitido por CORS'));
    }
  })
);
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API operativa'
  });
});

app.use('/api', apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);
