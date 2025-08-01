<script setup lang="ts">
interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp?: Date;
}

interface Props {
  message: Message;
}

defineProps<Props>();

const formatTime = (timestamp: Date): string => {
  return timestamp.toLocaleTimeString('ru-RU', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
};
</script>

<template>
  <div 
    :class="message.sender === 'user' ? 'flex justify-end mb-4' : 'flex justify-start mb-4'"
  >
    <div 
      :class="[
        'max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-sm border',
        message.sender === 'user' 
          ? 'bg-blue-600 text-white border-blue-500 rounded-br-md' 
          : 'bg-white text-gray-800 border-blue-200 rounded-bl-md'
      ]"
    >
      <p class="text-sm leading-relaxed whitespace-pre-wrap">{{ message.text }}</p>
      <span v-if="message.timestamp" class="text-xs opacity-70 mt-1 block">
        {{ formatTime(message.timestamp) }}
      </span>
    </div>
  </div>
</template>

