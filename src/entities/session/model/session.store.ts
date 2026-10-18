import { computed, ref } from "vue";
import { defineStore } from "pinia";
import { ServiceProvider } from "@/shared/api";
import type { AuthService } from "../api/auth.service";
import type { User } from "@/entities/user";
export const useSessionStore = defineStore(
  "session",
  () => {
    const accessToken = ref<string | null>(localStorage.getItem("session:token"));
    const user = ref<User | null>(JSON.parse(localStorage.getItem("session:user") || "null"));
    const error = ref<string | null>(null);
    const isAuthenticated = computed(() => accessToken.value !== null);
    function setSession(token: string, refreshToken: string, currentUser: User) {
      accessToken.value = token;
      user.value = currentUser;
      localStorage.setItem("session:token", token);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("session:user", JSON.stringify(currentUser));
    }
    async function login(username: string, password: string) {
      error.value = null;
      try {
        const data = await ServiceProvider.get<AuthService>("auth").login(username, password);
        setSession(data.accessToken, data.refreshToken, data);
      } catch (e) {
        error.value = (e as Error).message;
        throw e;
      }
    }
    function clearSession() {
      accessToken.value = null;
      user.value = null;
      error.value = null;
      localStorage.removeItem("session:token");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      localStorage.removeItem("session:user");
    }
    return {
      accessToken,
      user,
      error,
      isAuthenticated,
      setSession,
      login,
      clearSession,
    };
  },
  { persist: { key: "pinia-session" } },
);
