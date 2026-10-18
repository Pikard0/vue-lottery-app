<script setup lang="ts">
defineProps<{ label?: string; type?: "button" | "submit" }>();
</script>
<template>
  <button class="button" :type="type || 'button'">
    <slot>{{ label }}</slot>
  </button>
</template>
