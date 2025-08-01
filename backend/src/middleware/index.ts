import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import logger from '../utils/logger';

export const chatLimiter = rateLimit({
  windowMs: 60 * 1000, 
  max: 10, 
  message: {
    ok: false,
    error: 'Слишком много запросов. Попробуйте через минуту.',
    retryAfter: 60
  },
  standardHeaders: true,
  legacyHeaders: false
});

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  logger.info(`${req.method} ${req.path}`, { 
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });
  next();
};

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error('Unhandled error:', err);
  
  if (res.headersSent) {
    return next(err);
  }
  
  res.status(500).json({
    ok: false,
    error: 'Внутренняя ошибка сервера',
    code: 'INTERNAL_ERROR'
  });
};
