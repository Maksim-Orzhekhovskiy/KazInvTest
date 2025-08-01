import { ref, watch } from 'vue';
import { useSpeechRecognition } from './useSpeechRecognition';
import type { Message, ChatResponse } from '../types/chat';
import { API_CONFIG, CHAT_CONFIG } from '../constants/api';

export function useChat() {
  const userInput = ref<string>('');
  const messages = ref<Message[]>([]);
  const loading = ref<boolean>(false);
  
  const speechRecognition = useSpeechRecognition();
  
  watch(speechRecognition.transcript, (newTranscript, oldTranscript) => {
    if (newTranscript && newTranscript !== oldTranscript) {
      userInput.value = newTranscript;
      speechRecognition.clearTranscript();
    }
  });

  const sendMessage = async () => {
    const trimmedInput = userInput.value.trim();
    
    if (trimmedInput === '' || loading.value) return;
    
    if (trimmedInput.length > CHAT_CONFIG.MAX_MESSAGE_LENGTH) {
      messages.value.push({
        sender: 'assistant',
        text: `Сообщение слишком длинное. Максимум ${CHAT_CONFIG.MAX_MESSAGE_LENGTH} символов.`,
        timestamp: new Date(),
        id: generateMessageId()
      });
      return;
    }

    const userMessage: Message = {
      sender: 'user',
      text: trimmedInput,
      timestamp: new Date(),
      id: generateMessageId()
    };
    messages.value.push(userMessage);
    
    loading.value = true;
    const messageToSend = trimmedInput;
    userInput.value = '';

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUTS.REQUEST);
      
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CHAT}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: messageToSend }),
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData: ChatResponse = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data: ChatResponse = await response.json();
      const assistantText = data.text || 'Извините, не удалось получить ответ.';
      
      const assistantMessage: Message = {
        sender: 'assistant',
        text: assistantText,
        timestamp: new Date(),
        id: generateMessageId()
      };
      messages.value.push(assistantMessage);

    } catch (error: any) {
      console.error('Error sending message:', error);
      
      let errorMessage = 'Извините, произошла ошибка. Попробуйте еще раз.';
      
      if (error.name === 'AbortError') {
        errorMessage = 'Время ожидания истекло. Попробуйте еще раз.';
      } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Проблема с подключением к серверу. Проверьте интернет-соединение.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      const errorMessageObj: Message = {
        sender: 'assistant',
        text: errorMessage,
        timestamp: new Date(),
        id: generateMessageId()
      };
      messages.value.push(errorMessageObj);
    } finally {
      loading.value = false;
    }
  };
  
  const generateMessageId = (): string => {
    return `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  };
  
  const clearChat = () => {
    messages.value = [];
  };
  
  return {
    userInput,
    messages,
    loading,
    sendMessage,
    isListening: speechRecognition.isListening,
    isVoiceSupported: speechRecognition.isSupported,
    voiceError: speechRecognition.error,
    startVoiceInput: speechRecognition.startListening,
    stopVoiceInput: speechRecognition.stopListening,
    clearChat
  };
}
