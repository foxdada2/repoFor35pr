<template>
  <div class="page">
    <h1>Главная — Каталог курсов</h1>
    <p>Учебное приложение на Vue 3 и Vue Router.</p>
    <nav class="nav">
      <RouterLink to="/courses" class="nav-link">Каталог курсов</RouterLink>
      <RouterLink to="/dashboard" class="nav-link">Личный кабинет</RouterLink>
    </nav>
  </div>
</template>
<style scoped>
.page {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: sans-serif;
}
.nav {
  margin-top: 1.5rem;
  display: flex;
  gap: 1rem;
}
.nav-link {
  padding: 0.6rem 1.2rem;
  background: #42b983;
  color: #fff;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
}
.nav-link:hover {
  background: #36986c;
}
</style>
