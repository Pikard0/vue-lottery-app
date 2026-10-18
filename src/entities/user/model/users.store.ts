import { computed, ref } from "vue";
import { defineStore } from "pinia";
import { ServiceProvider } from "@/shared/api";
import type { User, CreateUserDto, UpdateUserDto } from "./types";
import type { UserService } from "../api/user.service";
export const useUsersStore = defineStore("users", () => {
  const users = ref<User[]>([]);
  const total = ref(0);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const hasUsers = computed(() => users.value.length > 0);
  const service = () => ServiceProvider.get<UserService>("users");
  async function fetchUsers(limit = 10, skip = 0, q = "") {
    isLoading.value = true;
    error.value = null;
    try {
      const data = await service().getAll({ limit, skip, q });
      users.value = data.users;
      total.value = data.total;
    } catch (e) {
      error.value = (e as Error).message;
    } finally {
      isLoading.value = false;
    }
  }
  async function fetchUser(id: number) {
    return service().getById(id);
  }
  async function createUser(data: CreateUserDto) {
    const user = await service().create(data);
    users.value.unshift(user);
    return user;
  }
  async function updateUser(id: number, data: UpdateUserDto) {
    const user = await service().update(id, data);
    const index = users.value.findIndex((item) => item.id === id);
    if (index >= 0) users.value[index] = { ...users.value[index], ...user };
    return user;
  }
  async function removeUser(id: number) {
    await service().delete(id);
    users.value = users.value.filter((user) => user.id !== id);
  }
  return {
    users,
    total,
    isLoading,
    error,
    hasUsers,
    fetchUsers,
    fetchUser,
    createUser,
    updateUser,
    removeUser,
  };
});
