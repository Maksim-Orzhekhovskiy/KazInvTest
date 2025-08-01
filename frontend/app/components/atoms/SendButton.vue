<script setup lang="ts">
interface Props {
  disabled?: boolean;
}

interface Emits {
  send: [];
}

defineProps<Props>();
defineEmits<Emits>();
</script>
<template>
  <button
    @click="$emit('send')"
    :disabled="disabled"
    :class="[
      'p-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 flex items-center justify-center',
      disabled && 'opacity-50 cursor-not-allowed'
    ]"
  >
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  </button>
</template>


