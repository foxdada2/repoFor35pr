<template>
  <div class="page center">
    <h2>Вход в систему</h2>
    <form @submit.prevent="login" class="login-form">
      <input
        v-model="password"
        type="password"
        placeholder="Пароль (введите maksim)"
      />
      <button type="submit">Войти</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
    <RouterLink to="/" class="home-link">На главную</RouterLink>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const password = ref("");
const error = ref(null);
const route = useRoute();
const router = useRouter();

const login = () => {
  error.value = null;

  if (password.value == "maksim") {
    localStorage.setItem("authToken", "demo");
    const redirectTo = route.query.redirect || "/dashboard";
    router.push(redirectTo);
  } else {
    error.value = 'Неверный пароль. Попробуйте "maksim"';
  }
};
</script>

<style scoped>
.page {
  max-width: 500px;
  margin: 4rem auto;
  padding: 0 1rem;
  font-family: sans-serif;
}
.center {
  text-align: center;
}
.login-form {
  margin: 1.5rem 0 0.75rem;
}
input {
  padding: 0.5rem;
  margin-right: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button {
  padding: 0.5rem 1rem;
  background: #4b5563;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.error {
  color: #c62828;
  margin-bottom: 1rem;
}
.home-link {
  display: inline-block;
  margin-top: 1rem;
  color: #4b5563;
  text-decoration: none;
}
</style>
