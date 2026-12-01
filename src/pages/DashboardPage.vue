<template>
  <div class="page">
    <h1>Личный кабинет. Вы авторизованы.</h1>
    <button @click="logout" class="btn-danger">Выйти</button>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const logout = () => {
  localStorage.removeItem("authToken");
  router.push("/login");
};
</script>

<style scoped>
.page {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: sans-serif;
}
.btn-danger {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background: #c62828;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
