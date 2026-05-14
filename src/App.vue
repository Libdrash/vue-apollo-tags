<template>
  <div class="app-shell">
    <header class="site-header">
      <router-link class="brand" to="/">
        <span class="brand-kicker">Vue 3 + Apollo Client + GraphQL</span>
        <span class="brand-title">Tags Lab</span>
      </router-link>

      <nav class="site-nav" aria-label="Основная навигация">
        <router-link to="/">Теги</router-link>
        <router-link to="/create">Создать</router-link>
        <router-link to="/about">О проекте</router-link>
      </nav>
    </header>

    <main class="page-shell">
      <router-view />
    </main>

    <footer class="site-footer">
      Учебный проект для практики CRUD-операций, роутинга и работы с Apollo GraphQL во Vue.
    </footer>
  </div>
</template>
