<script setup lang="ts">
interface Props {
  dotColor?: string;
}

withDefaults(defineProps<Props>(), {
  dotColor: 'bg-blue-500'
});
</script>
<template>
  <div class="flex justify-start mb-4">
    <div class="max-w-xs lg:max-w-md px-4 py-3 rounded-2xl rounded-bl-md bg-white border border-blue-200 text-gray-800 shadow-sm">
      <div class="flex items-center space-x-1">
        <div 
          v-for="i in 3" 
          :key="i" 
          class="w-2 h-2 bg-blue-500 rounded-full animate-bounce" 
          :style="{ animationDelay: `${(i - 1) * 0.1}s` }"
        />
      </div>
    </div>
  </div>
</template>


