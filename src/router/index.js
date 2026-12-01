import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import CoursesListPage from "../pages/CoursesListPage.vue";

const routes = [
  { path: "/", name: "Home", component: HomePage },
  { path: "/courses", name: "Courses", component: CoursesListPage },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
