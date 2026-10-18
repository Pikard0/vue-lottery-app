<script setup lang="ts">
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as yup from "yup";
import { useSessionStore } from "@/entities/session";
import { AppButton } from "@/shared/ui";
import { AppInput } from "@/shared/ui";

const session = useSessionStore();
const route = useRoute();
const router = useRouter();
const username = ref("emilys");
const password = ref("emilyspass");
const error = ref("");
const schema = yup.object({
  username: yup.string().required(),
  password: yup.string().min(6).required(),
});

async function submit() {
  error.value = "";
  try {
    await schema.validate({
      username: username.value,
      password: password.value,
    });
    await session.login(username.value, password.value);
    await router.push(String(route.query.redirect || "/users"));
  } catch (exception) {
    error.value = (exception as Error).message;
  }
}
</script>

<template>
  <form class="card auth-card" @submit.prevent="submit">
    <div class="logo centered"><span>✦</span> Vue Lottery</div>
    <h1>Вхід до кабінету</h1>
    <p class="muted">Тест: emilys / emilyspass</p>
    <label>Username<AppInput v-model="username" placeholder="Username" /></label>
    <label>Password<input v-model="password" type="password" placeholder="Password" /></label>
    <p v-if="error" class="error">
      {{ error }}
    </p>
    <AppButton class="full" type="submit"> Увійти </AppButton>
    <RouterLink class="back" to="/"> ← На головну </RouterLink>
  </form>
</template>
