import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import CoursesListPage from "../pages/CoursesListPage.vue";
import CoursePage from "../pages/CoursePage.vue";
import CoursesDescriptionPage from "../pages/CoursesDescriptionPage.vue";
import CourseProgramPage from "../pages/CourseProgramPage.vue";
import CourseReviewsPage from "../pages/CourseReviewsPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import DashboardPage from "../pages/DashboardPage.vue";
import NotFoundPage from "../pages/NotFoundPage.vue";

const routes = [
  { path: "/", name: "Home", component: HomePage },
  { path: "/courses", name: "Courses", component: CoursesListPage },
  {
    path: "/courses/:id",
    name: "CourseDetail",
    component: CoursePage,
    children: [
      { path: "", redirect: { name: "CoursesDescription" } },
      {
        path: "description",
        name: "CoursesDescription",
        component: CoursesDescriptionPage,
      },
      { path: "program", name: "CourseProgram", component: CourseProgramPage },
      { path: "reviews", name: "CourseReviews", component: CourseReviewsPage },
    ],
  },
  {
    path: "/login",
    name: "Login",
    component: LoginPage,
    meta: { guestOnly: true },
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: DashboardPage,
    meta: { requiresAuth: true },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFoundPage,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  const isLoggedIn = localStorage.getItem("authToken") == "demo";

  if (to.meta.requiresAuth && !isLoggedIn) {
    return { name: "Login", query: { redirect: to.fullPath } };
  }
  if (to.meta.guestOnly && isLoggedIn) {
    return { name: "Dashboard" };
  }
});

export default router;
