<script setup lang="ts">
import { useRouter } from "vue-router";
import { useSessionStore } from "@/entities/session";
const session = useSessionStore();
const router = useRouter();
function logout() {
  session.clearSession();
  router.push("/login");
}
</script>
<template>
  <header class="header">
    <div class="container header-inner">
      <RouterLink class="logo" to="/"> <span>✦</span> Vue Lottery </RouterLink>
      <nav>
        <RouterLink to="/"> Home </RouterLink>
        <RouterLink to="/about"> About author </RouterLink>
        <RouterLink to="/users"> Users </RouterLink>
        <button v-if="session.isAuthenticated" class="link-button" @click="logout">Logout</button>
        <RouterLink v-else to="/login"> Login </RouterLink>
      </nav>
    </div>
  </header>
</template>
