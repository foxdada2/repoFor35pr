<template>
  <div v-if="course">
    <h3>Программа курса</h3>
    <ol>
      <li v-for="(topic, index) in course.program" :key="index">
        {{ topic }}
      </li>
    </ol>
  </div>
</template>

<script setup>
import { inject } from "vue";

const course = inject("course");
</script>

<style scoped>
ol {
  padding-left: 1.25rem;
  line-height: 1.8;
}
</style>
