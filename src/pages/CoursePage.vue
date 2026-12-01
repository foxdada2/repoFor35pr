<template>
  <div class="page">
    <RouterLink to="/courses" class="back-link">← Назад к списку</RouterLink>

    <div v-if="!course" class="not-found">
      <h2>Курс не найден</h2>
      <p>Такого курса нет</p>
      <RouterLink to="/courses" class="btn">Назад к списку</RouterLink>
    </div>

    <div v-else>
      <h1>{{ course.title }}</h1>
      <p class="meta">
        Категория: <strong>{{ course.category }}</strong>
      </p>

      <nav class="tabs">
        <RouterLink to="description" class="tab-link" active-class="active"
          >Описание</RouterLink
        >
        <RouterLink to="program" class="tab-link" active-class="active"
          >Программа</RouterLink
        >
        <RouterLink to="reviews" class="tab-link" active-class="active"
          >Отзывы</RouterLink
        >
      </nav>

      <div class="tab-panel"><RouterView /></div>
    </div>
  </div>
</template>

<script setup>
import { computed, provide } from "vue";
import { useRoute } from "vue-router";
import { courses } from "../data/courses";

const route = useRoute();

const course = computed(() => {
  const id = Number(route.params.id);
  return courses.find((item) => item.id == id);
});

provide("course", course);
</script>

<style scoped>
.page {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: sans-serif;
}
.back-link {
  display: inline-block;
  margin-bottom: 1rem;
  color: #4b5563;
  text-decoration: none;
  font-weight: 600;
}
.tabs {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
  border-bottom: 2px solid #eee;
  padding-bottom: 0.5rem;
}
.tab-link {
  padding: 0.5rem 1rem;
  text-decoration: none;
  color: #333;
  border-radius: 4px;
}
.tab-link.active {
  background: #4b5563;
  color: #fff;
}
.tab-panel {
  margin-top: 1.25rem;
  padding: 1rem;
  border: 1px solid #eee;
  border-radius: 6px;
}
.not-found {
  margin-top: 1.5rem;
  padding: 1.5rem;
  background: #f9f9f9;
  border-radius: 8px;
}
.btn {
  display: inline-block;
  margin-top: 0.75rem;
  padding: 0.5rem 1rem;
  background: #4b5563;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
}
</style>
