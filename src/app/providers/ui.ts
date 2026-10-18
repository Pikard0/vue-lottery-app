import type { App } from "vue";
import PrimeVue from "primevue/config";

export function registerUi(app: App) {
  app.use(PrimeVue, { ripple: true });
}
