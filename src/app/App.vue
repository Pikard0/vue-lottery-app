<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import AppHeader from "@/widgets/app-header/AppHeader.vue";
import DefaultLayout from "@/app/layouts/DefaultLayout.vue";
import AuthLayout from "@/app/layouts/AuthLayout.vue";
const route = useRoute();
const layout = computed(() => (route.meta.layout === "auth" ? AuthLayout : DefaultLayout));
</script>
<template>
  <component :is="layout">
    <template #header> <AppHeader /> </template><RouterView />
  </component>
</template>
