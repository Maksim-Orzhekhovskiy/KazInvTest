import { ref, onUnmounted } from 'vue';
import { VOICE_CONFIG } from '../constants/api';

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  addEventListener(type: 'result', listener: (event: SpeechRecognitionEvent) => void): void;
  addEventListener(type: 'error', listener: (event: SpeechRecognitionErrorEvent) => void): void;
  addEventListener(type: 'start', listener: () => void): void;
  addEventListener(type: 'end', listener: () => void): void;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

export function useSpeechRecognition() {
  const isListening = ref<boolean>(false);
  const isSupported = ref<boolean>(false);
  const transcript = ref<string>('');
  const error = ref<string>('');
  
  let recognition: SpeechRecognition | null = null;

  const checkSupport = () => {
    if (typeof window !== 'undefined') {
      isSupported.value = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    }
    return isSupported.value;
  };

  const initRecognition = () => {
    if (!checkSupport()) {
      error.value = 'Голосовой ввод не поддерживается в вашем браузере';
      return null;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    
    recognition.continuous = VOICE_CONFIG.CONTINUOUS;
    recognition.interimResults = VOICE_CONFIG.INTERIM_RESULTS;
    recognition.lang = VOICE_CONFIG.LANGUAGE;

    recognition.addEventListener('start', () => {
      isListening.value = true;
      error.value = '';
    });

    recognition.addEventListener('end', () => {
      isListening.value = false;
    });

    recognition.addEventListener('result', (event: SpeechRecognitionEvent) => {
      let finalTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result && result.isFinal && result[0]) {
          finalTranscript += result[0].transcript;
        }
      }
      
      if (finalTranscript) {
        transcript.value = finalTranscript.trim();
      }
    });

    recognition.addEventListener('error', (event: SpeechRecognitionErrorEvent) => {
      isListening.value = false;
      
      switch (event.error) {
        case 'no-speech':
          error.value = 'Речь не обнаружена. Попробуйте еще раз.';
          break;
        case 'audio-capture':
          error.value = 'Микрофон недоступен.';
          break;
        case 'not-allowed':
          error.value = 'Доступ к микрофону запрещен.';
          break;
        case 'network':
          error.value = 'Ошибка сети.';
          break;
        default:
          error.value = 'Ошибка распознавания речи.';
      }
    });

    return recognition;
  };

  const startListening = () => {
    if (!recognition) {
      initRecognition();
    }
    
    if (recognition && !isListening.value) {
      transcript.value = '';
      error.value = '';
      try {
        recognition.start();
      } catch (err) {
        error.value = 'Не удалось запустить распознавание речи';
        console.error('Speech recognition error:', err);
        isListening.value = false;
      }
    }
  };

  const stopListening = () => {
    if (recognition && isListening.value) {
      recognition.stop();
      isListening.value = false;
    }
  };

  const clearTranscript = () => {
    transcript.value = '';
  };

  onUnmounted(() => {
    if (recognition) {
      recognition.abort();
    }
  });

  checkSupport();

  return {
    isListening,
    isSupported,
    transcript,
    error,
    startListening,
    stopListening,
    clearTranscript
  };
}
