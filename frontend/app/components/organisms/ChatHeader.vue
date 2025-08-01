
<script setup lang="ts">
interface Props {
  title?: string;
  subtitle?: string;
}

withDefaults(defineProps<Props>(), {
  title: 'AI Чат Ассистент',
  subtitle: 'Задавайте вопросы и получайте ответы'
});
</script>
<template>
  <header class="px-8 py-6 bg-blue-100/80 backdrop-blur-sm border border-blue-200 rounded-2xl shadow-sm flex-shrink-0">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-blue-900">{{ title }}</h1>
        <p class="text-blue-600 text-sm">{{ subtitle }}</p>
      </div>
    </div>
  </header>
</template>

