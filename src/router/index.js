import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import CoursesListPage from "../pages/CoursesListPage.vue";
import CoursePage from "../pages/CoursePage.vue";
import CoursesDescriptionPage from "../pages/CoursesDescriptionPage.vue";
import CourseProgramPage from "../pages/CourseProgramPage.vue";
import CourseReviewsPage from "../pages/CourseReviewsPage.vue";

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
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
