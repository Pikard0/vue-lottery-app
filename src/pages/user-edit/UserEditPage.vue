<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useUsersStore, type UpdateUserDto } from "@/entities/user";
const props = defineProps<{ id: string }>();
const store = useUsersStore();
const router = useRouter();
const loading = ref(true);
const message = ref("");
const form = reactive<UpdateUserDto>({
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
    Object.assign(form, await store.fetchUser(Number(props.id)));
  } catch (exception) {
    message.value = (exception as Error).message;
  } finally {
    loading.value = false;
  }
});
async function save() {
  try {
    await store.updateUser(Number(props.id), form);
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
      <form v-if="!loading" class="form-grid" @submit.prevent="save">
        <label>Ім'я<input v-model="form.firstName" required /></label
        ><label>Прізвище<input v-model="form.lastName" required /></label
        ><label>Email<input v-model="form.email" type="email" required /></label
        ><label>Username<input v-model="form.username" required /></label
        ><label>Password<input v-model="form.password" type="password" /></label
        ><label>Вік<input v-model="form.age" type="number" required /></label
        ><label>Стать<input v-model="form.gender" required /></label
        ><label>Телефон<input v-model="form.phone" required /></label>
        <p v-if="message" class="error">
          {{ message }}
        </p>
        <button class="button" type="submit">Зберегти</button>
      </form>
      <p v-else>Завантаження...</p>
    </div>
  </section>
</template>
