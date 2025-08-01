import { ValidationResult, ChatRequest } from '../types';

export const validateChatRequest = (body: any): ValidationResult => {
  const prompt: unknown = body?.prompt;
  
  if (typeof prompt !== 'string' || prompt.trim().length === 0) {
    return {
      isValid: false,
      error: 'Prompt is required',
      code: 'EMPTY_PROMPT'
    };
  }
  
  if (prompt.trim().length > 4000) {
    return {
      isValid: false,
      error: 'Сообщение слишком длинное. Максимум 4000 символов.',
      code: 'PROMPT_TOO_LONG'
    };
  }
  
  return {
    isValid: true,
    data: {
      prompt: prompt.trim()
    } as ChatRequest
  };
};
