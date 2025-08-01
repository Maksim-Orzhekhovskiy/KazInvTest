export interface Message {
  sender: 'user' | 'assistant';
  text: string;
  timestamp?: Date;
  id: string;
}

export interface ChatResponse {
  ok: boolean;
  text?: string;
  error?: string;
  code?: string;
  requestId?: string;
}

export interface SpeechRecognitionError {
  error: string;
  message?: string;
}

export interface VoiceInputState {
  isListening: boolean;
  isSupported: boolean;
  transcript: string;
  error: string;
}

export interface ChatState {
  userInput: string;
  messages: Message[];
  loading: boolean;
}
