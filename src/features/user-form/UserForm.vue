<script setup lang="ts">
import type { UpdateUserDto } from "@/entities/user";
const props = defineProps<{ modelValue: UpdateUserDto; loading?: boolean; error?: string }>();
const emit = defineEmits<{ "update:modelValue": [value: UpdateUserDto]; submit: [] }>();
function update(field: keyof UpdateUserDto, value: string | number) {
  emit("update:modelValue", { ...props.modelValue, [field]: value });
}
</script>
<template>
  <form class="form-grid" @submit.prevent="$emit('submit')">
    <label
      >Ім'я<input
        :value="modelValue.firstName"
        required
        @input="update('firstName', ($event.target as HTMLInputElement).value)"
    /></label>
    <label
      >Прізвище<input
        :value="modelValue.lastName"
        required
        @input="update('lastName', ($event.target as HTMLInputElement).value)"
    /></label>
    <label
      >Email<input
        :value="modelValue.email"
        type="email"
        required
        @input="update('email', ($event.target as HTMLInputElement).value)"
    /></label>
    <label
      >Username<input
        :value="modelValue.username"
        required
        @input="update('username', ($event.target as HTMLInputElement).value)"
    /></label>
    <label
      >Password<input
        :value="modelValue.password"
        type="password"
        @input="update('password', ($event.target as HTMLInputElement).value)"
    /></label>
    <label
      >Вік<input
        :value="modelValue.age"
        type="number"
        required
        @input="update('age', Number(($event.target as HTMLInputElement).value))"
    /></label>
    <label
      >Стать<input
        :value="modelValue.gender"
        required
        @input="update('gender', ($event.target as HTMLInputElement).value)"
    /></label>
    <label
      >Телефон<input
        :value="modelValue.phone"
        required
        @input="update('phone', ($event.target as HTMLInputElement).value)"
    /></label>
    <p v-if="error" class="error">{{ error }}</p>
    <button class="button" type="submit" :disabled="loading">Зберегти</button>
  </form>
</template>
