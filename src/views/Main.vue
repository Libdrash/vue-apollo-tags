<script setup>
import { computed } from "vue";
import { useDeleteTag } from "../composables/useDeleteTag";
import { usePaginatedTags } from "../composables/usePaginatedTags";

const { error, hasMore, loadMore, loading, tags, currentPage, totalPages } =
  usePaginatedTags(10);
const { deleteTag } = useDeleteTag();

const visibleTagsCount = computed(() => tags.value.length);

const handleDeleteTag = async (tagId) => {
  await deleteTag({ tagId });
};
</script>

<template>
  <section class="page page-main">
    <div class="hero-panel">
      <div class="eyebrow">Тестовый CRUD-проект</div>
      <h1>Коллекция тегов на Vue и Apollo GraphQL</h1>
      <p class="page-lead">
        Небольшой учебный интерфейс, в котором можно просматривать, создавать,
        редактировать и удалять теги через GraphQL API. Проект нужен как
        спокойный полигон для практики связки Vue Router, Apollo Client и
        composables.
      </p>

      <div class="hero-actions">
        <router-link class="button-link" to="/create">
          Добавить новый тег
        </router-link>
        <router-link class="button-link button-link-secondary" to="/about">
          Что здесь изучается
        </router-link>
      </div>

      <div class="hero-metrics">
        <div class="metric-card">
          <span class="metric-label">Загружено тегов</span>
          <div class="metric-value">{{ visibleTagsCount }}</div>
        </div>
        <div class="metric-card">
          <span class="metric-label">Текущая страница</span>
          <div class="metric-value">{{ currentPage }}</div>
        </div>
        <div class="metric-card">
          <span class="metric-label">Всего страниц</span>
          <div class="metric-value">{{ totalPages }}</div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <section class="panel">
        <div class="section-head">
          <h2>Список тегов</h2>
          <p class="section-copy">
            Нажми на название, чтобы открыть страницу редактирования. Удаление
            работает напрямую через мутацию Apollo.
          </p>
        </div>

        <div v-if="error" class="status-card status-error">
          Не удалось получить теги: {{ error.message }}
        </div>

        <div v-else-if="loading && !tags.length" class="status-card">
          Загружаю данные из GraphQL API...
        </div>

        <div v-else-if="tags.length" class="tag-list">
          <article v-for="tag in tags" :key="tag.id" class="tag-card">
            <button
              type="button"
              class="tag-name-button"
              @click="$router.push(`/edit/${tag.id}`)"
            >
              <span class="tag-badge">ID {{ tag.id }}</span>
              <span class="tag-title">{{ tag.name }}</span>
            </button>

            <button
              type="button"
              class="danger-button"
              @click="handleDeleteTag(tag.id)"
            >
              Удалить
            </button>
          </article>
        </div>

        <div v-else class="status-card">
          Пока теги не загружены. Можно начать с создания первого элемента.
        </div>

        <div class="action-row">
          <button
            type="button"
            class="primary-button"
            @click="loadMore"
            :disabled="loading || !hasMore"
          >
            {{
              loading && tags.length
                ? "Загружаю..."
                : hasMore
                  ? "Показать еще"
                  : "Все страницы загружены"
            }}
          </button>

          <router-link class="text-link" to="/create">
            Перейти к форме создания
          </router-link>
        </div>
      </section>

      <aside class="panel panel-accent">
        <div class="section-head">
          <h2>Что здесь тренируется</h2>
          <p class="section-copy">
            Визуально это маленький каталог, а технически хороший учебный стенд
            для базового GraphQL CRUD на фронтенде.
          </p>
        </div>

        <ul class="feature-list">
          <li>получение списка через <code>useQuery</code> и пагинацию</li>
          <li>создание тега через мутацию и возврат на главную</li>
          <li>редактирование записи по <code>id</code> из маршрута</li>
          <li>удаление элемента из списка с обновлением Apollo Cache</li>
          <li>работа с отдельными страницами через <code>vue-router</code></li>
        </ul>
      </aside>
    </div>
  </section>
</template>
