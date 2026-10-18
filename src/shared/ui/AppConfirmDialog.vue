<script setup lang="ts">
defineProps<{ visible: boolean; message?: string }>();
defineEmits<{ confirm: []; cancel: [] }>();
</script>
<template>
  <div v-if="visible" class="confirm-dialog">
    <p>{{ message || "Підтвердити дію?" }}</p>
    <button class="button" @click="$emit('confirm')">Так</button
    ><button class="button secondary" @click="$emit('cancel')">Скасувати</button>
  </div>
</template>
