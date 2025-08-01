
<script setup lang="ts">
import { ref, nextTick, onMounted, watch } from 'vue';
import { useChat } from './composables/useChat';
import ChatHeader from './components/organisms/ChatHeader.vue';
import WelcomeMessage from './components/organisms/WelcomeMessage.vue';
import MessageItem from './components/molecules/MessageItem.vue';
import TypingIndicator from './components/molecules/TypingIndicator.vue';
import ChatInput from './components/organisms/ChatInput.vue';

const { 
  userInput, 
  messages, 
  loading, 
  sendMessage,
  isListening,
  isVoiceSupported,
  voiceError,
  startVoiceInput,
  stopVoiceInput
} = useChat();

const messagesContainer = ref<HTMLElement | null>(null);

const scrollToBottom = async () => {
  await nextTick();
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
};

onMounted(() => {
  const unwatch = watch(messages, async () => {
    await scrollToBottom();
  }, { deep: true });
});
</script>

<template>
  <div class="h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col p-4">
    <ChatHeader />
    <div class="flex-1 overflow-y-auto px-8 py-6 space-y-4 min-h-0" ref="messagesContainer">
      <WelcomeMessage v-if="messages.length === 0" />
      <MessageItem 
        v-for="message in messages" 
        :key="message.id" 
        :message="message"
      />
      <TypingIndicator v-if="loading" />
    </div>
    <ChatInput
      v-model="userInput"
      placeholder="Задай свой вопрос"
      :loading="loading"
      :is-listening="isListening"
      :is-voice-supported="isVoiceSupported"
      :voice-error="voiceError"
      @send="sendMessage"
      @start-voice="startVoiceInput"
      @stop-voice="stopVoiceInput"
    />
  </div>
</template>