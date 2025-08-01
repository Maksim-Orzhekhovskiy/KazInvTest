<script setup lang="ts">
interface Props {
  icon?: string;
  title?: string;
  subtitle?: string;
}

withDefaults(defineProps<Props>(), {
  icon: '💬',
  title: 'Добро пожаловать в чат!',
  subtitle: 'Задайте любой вопрос или используйте голосовой ввод'
});
</script>
<template>
  <div class="text-center text-blue-600 mt-20">
    <div class="text-6xl mb-4">{{ icon }}</div>
    <p class="text-xl mb-2 font-semibold">{{ title }}</p>
    <p class="text-sm text-blue-500">{{ subtitle }}</p>
  </div>
</template>


