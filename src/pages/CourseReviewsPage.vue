<template>
  <div v-if="course">
    <h3>Отзывы студентов</h3>
    <div
      v-for="(review, index) in course.reviews"
      :key="index"
      class="review-card"
    >
      <p>
        <strong>{{ review.author }}</strong> — Рейтинг: {{ review.rating }} / 5
      </p>
      <p>{{ review.text }}</p>
    </div>
  </div>
</template>

<script setup>
import { inject } from "vue";

const course = inject("course");
</script>

<style scoped>
.review-card {
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
}
.review-card:last-child {
  border-bottom: none;
}
</style>
