import { Router, Request, Response } from 'express';
import { chatHandler } from './chat';
import { chatLimiter } from '../middleware';
import { HealthResponse } from '../types';

const router = Router();

router.get('/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    status: 'healthy'
  } as HealthResponse);
});

router.post('/api/chat', chatLimiter, chatHandler);

export default router;
