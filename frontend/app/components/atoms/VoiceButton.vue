<script setup lang="ts">
interface Props {
  isVoiceSupported: boolean;
  isListening: boolean;
  disabled?: boolean;
}

interface Emits {
  startVoice: [];
  stopVoice: [];
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const handleClick = () => {
  if (props.isListening) {
    emit('stopVoice');
  } else {
    emit('startVoice');
  }
};
</script>

<template>
  <button 
    v-if="isVoiceSupported"
    @click="handleClick"
    :disabled="disabled"
    :class="[
      'p-3 rounded-lg flex items-center justify-center transition-all duration-200',
      isListening 
        ? 'bg-blue-500 hover:bg-blue-600 text-white animate-pulse' 
        : 'bg-blue-600 hover:bg-blue-500 text-white',
      disabled && 'opacity-50 cursor-not-allowed'
    ]"
  >
    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 715 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clip-rule="evenodd" />
    </svg>
  </button>
</template>

