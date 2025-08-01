// API константы

export const API_CONFIG = {
  BASE_URL: 'http://localhost:8080',
  ENDPOINTS: {
    CHAT: '/api/chat',
    HEALTH: '/health'
  },
  TIMEOUTS: {
    REQUEST: 30000, 
    RETRY_DELAY: 1000 
  }
} as const;

export const CHAT_CONFIG = {
  MAX_MESSAGE_LENGTH: 4000,
  MAX_MESSAGES_HISTORY: 100,
  TYPING_INDICATOR_DELAY: 500
} as const;

export const VOICE_CONFIG = {
  LANGUAGE: 'ru-RU',
  MAX_SILENCE_TIME: 3000, 
  CONTINUOUS: false,
  INTERIM_RESULTS: true
} as const;
