<template>
  <div class="page">
    <h1>Курсы пр35 часть 2 Канашевич</h1>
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
  background: #4b5563;
  color: #fff;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
}
.nav-link:hover {
  background: #4b5563;
}
</style>
