<script setup lang="ts">
defineProps<{
  modelValue?: string | number;
  error?: string;
  type?: string;
  placeholder?: string;
}>();
defineEmits<{ "update:modelValue": [value: string] }>();
</script>
<template>
  <div>
    <input
      :value="modelValue"
      :type="type || 'text'"
      :placeholder="placeholder"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    /><small v-if="error" class="error">{{ error }}</small>
  </div>
</template>
