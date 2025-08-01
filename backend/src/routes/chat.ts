import { Request, Response } from 'express';
import { askChatGPT } from '../services/openai';
import { ChatRequest, ChatResponse, ErrorResponse } from '../types';
import { validateChatRequest } from '../utils/validation';
import logger from '../utils/logger';

export const chatHandler = async (req: Request, res: Response) => {
  const startTime = Date.now();
  
  try {
    const validation = validateChatRequest(req.body);
    if (!validation.isValid) {
      logger.warn('Chat validation failed', { 
        error: validation.error, 
        code: validation.code 
      });
      return res.status(400).json({
        ok: false,
        error: validation.error,
        code: validation.code
      } as ErrorResponse);
    }

    const { prompt } = validation.data as ChatRequest;
    logger.info('Processing chat request', { promptLength: prompt.length });
    
    const text = await askChatGPT(prompt);
    
    const duration = Date.now() - startTime;
    logger.info('Chat request completed', { duration });
        
    return res.json({
      ok: true,
      text
    } as ChatResponse);
    
  } catch (err: any) {
    const duration = Date.now() - startTime;
    logger.error('Chat request failed', { error: err.message, duration });
    
    const errorResponse = handleChatError(err);
    return res.status(errorResponse.status).json(errorResponse.body);
  }
};

const handleChatError = (err: any) => {
  let status = 500;
  let message = 'Внутренняя ошибка сервера';
  let code = 'INTERNAL_ERROR';
  
  if (err?.status === 401) {
    status = 500;
    message = 'Проблема с конфигурацией сервиса';
    code = 'SERVICE_CONFIG_ERROR';
  } else if (err?.status === 429) {
    status = 429;
    message = 'Слишком много запросов к OpenAI. Попробуйте позже.';
    code = 'OPENAI_RATE_LIMIT';
  } else if (err?.code === 'ENOTFOUND' || err?.code === 'ECONNREFUSED') {
    message = 'Проблема с сетевым соединением';
    code = 'NETWORK_ERROR';
  }
  
  return {
    status,
    body: {
      ok: false,
      error: message,
      code
    } as ErrorResponse
  };
};
