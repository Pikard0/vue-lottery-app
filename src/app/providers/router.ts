import { createRouter, createWebHashHistory } from "vue-router";
import { useSessionStore } from "@/entities/session";
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/pages/home/HomePage.vue"),
      meta: { title: "Home" },
    },
    {
      path: "/about",
      name: "about",
      component: () => import("@/pages/about/AboutPage.vue"),
      meta: { title: "About author" },
    },
    {
      path: "/login",
      name: "login",
      component: () => import("@/pages/login/LoginPage.vue"),
      meta: { title: "Login", layout: "auth" },
    },
    {
      path: "/users",
      name: "users",
      component: () => import("@/pages/users/UsersPage.vue"),
      meta: { requiresAuth: true, title: "Users" },
    },
    {
      path: "/users/:id(\\d+)",
      name: "user-details",
      props: true,
      component: () => import("@/pages/user-details/UserDetailsPage.vue"),
      meta: { requiresAuth: true, title: "User" },
    },
    {
      path: "/users/:id(\\d+)/edit",
      name: "user-edit",
      props: true,
      component: () => import("@/pages/user-edit/UserEditPage.vue"),
      meta: { requiresAuth: true, title: "Edit user" },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/pages/not-found/NotFoundPage.vue"),
      meta: { title: "404" },
    },
  ],
});
router.beforeEach((to) => {
  const session = useSessionStore();
  if (to.meta.requiresAuth && !session.isAuthenticated)
    return { name: "login", query: { redirect: to.fullPath } };
  if (to.name === "login" && session.isAuthenticated) return { name: "users" };
});
router.afterEach((to) => {
  document.title = `${String(to.meta.title || "Vue Lottery App")} · Vue Lottery App`;
});
export default router;
