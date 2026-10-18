<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useUsersStore, type UpdateUserDto } from "@/entities/user";
import { UserForm } from "@/features/user-form";
const props = defineProps<{ id: string }>();
const store = useUsersStore();
const router = useRouter();
const loading = ref(true);
const message = ref("");
const form = ref<UpdateUserDto>({
  firstName: "",
  lastName: "",
  email: "",
  username: "",
  password: "",
  age: 18,
  gender: "",
  phone: "",
});
onMounted(async () => {
  try {
    form.value = await store.fetchUser(Number(props.id));
  } catch (exception) {
    message.value = (exception as Error).message;
  } finally {
    loading.value = false;
  }
});
async function save() {
  try {
    await store.updateUser(Number(props.id), form.value);
    await router.push(`/users/${props.id}`);
  } catch (exception) {
    message.value = (exception as Error).message;
  }
}
</script>

<template>
  <section class="narrow">
    <RouterLink class="back" :to="`/users/${props.id}`"> ← До профілю </RouterLink>
    <div class="card">
      <p class="eyebrow">EDIT USER</p>
      <h1>Редагування користувача</h1>
      <UserForm v-if="!loading" v-model="form" :error="message" @submit="save" />
      <p v-else>Завантаження...</p>
    </div>
  </section>
</template>
