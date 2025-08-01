<script setup lang="ts">
import { computed } from 'vue';
import VoiceButton from '../atoms/VoiceButton.vue';
import SendButton from '../atoms/SendButton.vue';

interface Props {
  modelValue: string;
  placeholder?: string;
  loading?: boolean;
  isListening?: boolean;
  isVoiceSupported?: boolean;
  voiceError?: string;
  disabled?: boolean;
}

interface Emits {
  'update:modelValue': [value: string];
  send: [];
  startVoice: [];
  stopVoice: [];
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Type your message...',
  loading: false,
  isListening: false,
  isVoiceSupported: false,
  disabled: false
});

const emit = defineEmits<Emits>();

const inputValue = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value)
});

const handleSend = () => {
  if (!props.loading && inputValue.value.trim() && !props.isListening) {
    emit('send');
  }
};
</script>

<template>
  <div class="px-8 py-6 flex gap-4 items-center bg-blue-100/80 backdrop-blur-sm border border-blue-200 rounded-2xl shadow-sm flex-shrink-0 mt-4">
    <input
      type="text"
      v-model="inputValue"
      :placeholder="placeholder"
      @keyup.enter="handleSend"
      :disabled="disabled"
      class="flex-grow py-3 px-4 rounded-lg bg-white border border-blue-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-blue-400"
    />
    
    <VoiceButton
      :is-voice-supported="isVoiceSupported"
      :is-listening="isListening"
      :disabled="loading"
      @start-voice="$emit('startVoice')"
      @stop-voice="$emit('stopVoice')"
    />
    
    <div v-if="voiceError" class="text-blue-600 text-xs text-center max-w-xs font-medium">
      {{ voiceError }}
    </div>
    <div v-else-if="isListening" class="text-blue-600 text-xs text-center font-medium">
      Говорите...
    </div>
    
    <SendButton
      :disabled="loading || !inputValue.trim() || isListening"
      @send="handleSend"
    />
  </div>
</template>

