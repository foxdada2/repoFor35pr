<template>
  <div class="page">
    <div class="top-bar">
      <h1>Каталог курсов</h1>
      <RouterLink to="/" class="back-link">На главную</RouterLink>
    </div>

    <div class="filters">
      <button
        :class="{ active: currentCategory == 'all' }"
        @click="setCategory('all')"
      >
        Все
      </button>
      <button
        :class="{ active: currentCategory == 'frontend' }"
        @click="setCategory('frontend')"
      >
        Frontend
      </button>
      <button
        :class="{ active: currentCategory == 'backend' }"
        @click="setCategory('backend')"
      >
        Backend
      </button>
    </div>
    <div v-if="isLoading" class="status-box">
      <div class="spinner"></div>
      <p>Загрузка списка курсов...</p>
    </div>
    <div v-else-if="error" class="error-box">
      <p>{{ error }}</p>
      <button @click="loadCourses">Повторить попытку</button>
    </div>
    <div v-else>
      <p v-if="filteredCourses.length == 0">Курсы не найдены.</p>
      <div v-else class="courses-grid">
        <div v-for="course in filteredCourses" :key="course.id" class="card">
          <span class="category">{{ course.category }}</span>
          <h3>{{ course.title }}</h3>
          <RouterLink :to="`/courses/${course.id}`" class="btn-detail"
            >Подробнее</RouterLink
          >
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { courses as coursesData } from "../data/courses";

const route = useRoute();
const router = useRouter();

const courses = ref([]);
const isLoading = ref(true);
const error = ref(null);

const currentCategory = computed(() => route.query.category || "all");

const filteredCourses = computed(() => {
  if (currentCategory.value == "all") {
    return courses.value;
  }
  return courses.value.filter(
    (course) => course.category == currentCategory.value,
  );
});

const setCategory = (category) => {
  router.push({
    name: "Courses",
    query: { category },
  });
};

const loadCourses = () => {
  isLoading.value = true;
  error.value = null;

  setTimeout(() => {
    try {
      if (!Array.isArray(coursesData)) {
        throw new Error("Ошибка загрузки данных курсов");
      }
      courses.value = coursesData;
    } catch (err) {
      error.value = err.message || "Неизвестная ошибка";
    } finally {
      isLoading.value = false;
    }
  }, 1000);
};

onMounted(() => {
  loadCourses();
});
</script>

<style scoped>
.page {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: sans-serif;
}
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.back-link {
  color: #4b5563;
  text-decoration: none;
  font-weight: 600;
}
.filters {
  margin: 1.5rem 0;
  display: flex;
  gap: 0.5rem;
}
.filters button {
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
}
.filters button.active {
  background: #4b5563;
  color: #fff;
  border-color: #4b5563;
}
.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1rem;
}
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.category {
  display: inline-block;
  width: fit-content;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  background: #eef7f3;
  color: #2c7a57;
  border-radius: 4px;
  text-transform: uppercase;
}
.btn-detail {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.5rem 0.9rem;
  background: #42b983;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
  text-align: center;
}
.status-box {
  text-align: center;
  padding: 2rem 0;
}
.spinner {
  width: 36px;
  height: 36px;
  margin: 0 auto 0.75rem;
  border: 4px solid #e0e0e0;
  border-top-color: #42b983;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.error-box {
  padding: 1rem;
  background: #ffebee;
  color: #c62828;
  border-radius: 6px;
}
</style>
