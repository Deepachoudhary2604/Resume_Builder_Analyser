import helmet from "helmet";
import rateLimit from "express-rate-limit";


export const configureSecurity = (app) => {
  // Set security HTTP headers
  app.use(helmet({
    crossOriginResourcePolicy: false,
  }));

  // Limit requests from same API (default: 200 requests per hour)
  const maxRequests = parseInt(process.env.RATE_LIMIT_MAX || '200', 10);
  const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS || String(60 * 60 * 1000), 10);
  const limiter = rateLimit({
    max: maxRequests,
    windowMs,
    message: 'Too many requests from this IP, please try again later.',
  });
  app.use('/api', limiter);

};
