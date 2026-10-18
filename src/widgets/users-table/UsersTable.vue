<script setup lang="ts">
import type { User } from "@/entities/user";
import { AppTable } from "@/shared/ui";
defineProps<{ users: User[] }>();
defineEmits<{ remove: [id: number] }>();
</script>
<template>
  <AppTable
    ><div class="user-grid">
      <div v-for="user in users" :key="user.id" class="user-card">
        <RouterLink class="user-main" :to="`/users/${user.id}`"
          ><img :src="user.image" alt="" />
          <div>
            <strong>{{ user.firstName }} {{ user.lastName }}</strong
            ><small>{{ user.email }}</small
            ><small>@{{ user.username }}</small>
          </div></RouterLink
        ><button class="delete-button" title="Видалити" @click="$emit('remove', user.id)">×</button>
      </div>
    </div></AppTable
  >
</template>
