<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import { useRoute, useRouter } from "vue-router";
import { useUsersStore, type CreateUserDto } from "@/entities/user";
import { AppButton, AppConfirmDialog, AppInput, AppTable } from "@/shared/ui";

const store = useUsersStore();
const { users, isLoading, error } = storeToRefs(store);
const { fetchUsers, createUser, removeUser } = store;
const route = useRoute();
const router = useRouter();
const query = ref(String(route.query.q || ""));
const page = computed(() => Math.max(1, Number(route.query.page || 1)));
const limit = 10;
const showCreate = ref(false);
const pendingDelete = ref<number | null>(null);
const form = ref<CreateUserDto>({
  firstName: "",
  lastName: "",
  email: "",
  username: "",
  password: "",
  age: 18,
  gender: "",
  phone: "",
});

function load() {
  fetchUsers(limit, (page.value - 1) * limit, query.value);
}
function search() {
  router.push({ query: { q: query.value || undefined, page: 1 } });
}
function changePage(delta: number) {
  router.push({
    query: { q: query.value || undefined, page: page.value + delta },
  });
}
async function submitCreate() {
  await createUser(form.value);
  showCreate.value = false;
}
function deleteUser(id: number) {
  pendingDelete.value = id;
}
async function confirmDelete() {
  if (pendingDelete.value !== null) await removeUser(pendingDelete.value);
  pendingDelete.value = null;
}
onMounted(load);
watch(() => route.fullPath, load);
</script>

<template>
  <section>
    <div class="page-heading">
      <div>
        <p class="eyebrow">SECURE AREA</p>
        <h1>Користувачі</h1>
      </div>
      <AppButton @click="showCreate = !showCreate"> ＋ Додати </AppButton>
    </div>
    <form v-if="showCreate" class="card create-form" @submit.prevent="submitCreate">
      <h3>Новий користувач</h3>
      <div class="form-grid">
        <label>Ім'я<input v-model="form.firstName" required /></label
        ><label>Прізвище<input v-model="form.lastName" required /></label
        ><label>Email<input v-model="form.email" type="email" required /></label
        ><label>Username<input v-model="form.username" required /></label
        ><label>Password<input v-model="form.password" minlength="6" required /></label
        ><label>Телефон<input v-model="form.phone" required /></label>
      </div>
      <AppButton type="submit"> Створити </AppButton>
    </form>
    <div class="toolbar">
      <AppInput
        v-model="query"
        placeholder="Пошук користувача..."
        @keyup.enter="search"
      /><AppButton @click="search"> Знайти </AppButton>
    </div>
    <p v-if="isLoading" class="state">Завантаження...</p>
    <p v-else-if="error" class="error state">
      {{ error }}
    </p>
    <AppTable v-else>
      <div class="user-grid">
        <div v-for="user in users" :key="user.id" class="user-card">
          <RouterLink class="user-main" :to="`/users/${user.id}`">
            <img :src="user.image" alt="" />
            <div>
              <strong>{{ user.firstName }} {{ user.lastName }}</strong
              ><small>{{ user.email }}</small
              ><small>@{{ user.username }}</small>
            </div> </RouterLink
          ><button class="delete-button" title="Видалити" @click="deleteUser(user.id)">×</button>
        </div>
      </div>
    </AppTable>
    <div class="pagination">
      <button :disabled="page === 1" @click="changePage(-1)">← Назад</button
      ><span>Сторінка {{ page }}</span
      ><button :disabled="users.length < limit" @click="changePage(1)">Далі →</button>
    </div>
    <AppConfirmDialog
      :visible="pendingDelete !== null"
      message="Видалити користувача?"
      @confirm="confirmDelete"
      @cancel="pendingDelete = null"
    />
  </section>
</template>
