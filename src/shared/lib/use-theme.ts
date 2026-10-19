import { computed, ref } from "vue";

export type Theme = "light" | "dark";

const STORAGE_KEY = "app-theme";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }

  const savedTheme = window.localStorage.getItem(STORAGE_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return "dark";
}

const theme = ref<Theme>(getInitialTheme());

function applyTheme(value: Theme): void {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.dataset.theme = value;
}

function setTheme(value: Theme): void {
  theme.value = value;
  applyTheme(value);

  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, value);
  }
}

applyTheme(theme.value);

export function useTheme() {
  const isDark = computed(() => theme.value === "dark");

  function toggleTheme(): void {
    setTheme(isDark.value ? "light" : "dark");
  }

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
  };
}
