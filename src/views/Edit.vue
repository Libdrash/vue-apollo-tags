<template>
  <section class="page">
    <div class="back-row">
      <router-link class="back-link" to="/">← Вернуться к списку тегов</router-link>
    </div>

    <div class="form-layout">
      <div class="form-card">
        <div class="section-head">
          <div class="eyebrow">Edit</div>
          <h1>Редактирование тега</h1>
          <p class="section-copy">
            Страница получает <code>id</code> из маршрута, подтягивает текущие
            данные и отправляет мутацию обновления.
          </p>
        </div>

        <div v-if="loading" class="status-card">Загружаю текущие данные тега...</div>

        <form v-else @submit.prevent="handleSubmit" class="form-card form-card-inner">
          <label class="field-label">
            <span>Название тега</span>
            <input v-model="tagName" type="text" placeholder="Обновленное имя тега" />
          </label>

          <p class="field-hint">
            После сохранения вызывается мутация <code>updateTag</code> и
            происходит переход на главную страницу.
          </p>

          <div class="form-actions">
            <button type="submit" class="primary-button">Сохранить изменения</button>
            <router-link class="secondary-button" to="/about">
              Открыть описание проекта
            </router-link>
          </div>
        </form>
      </div>

      <aside class="aside-note">
        <div class="note-card">
          <strong>Что тут важно</strong>
          Эта страница показывает связку <code>useRoute</code>,
          <code>useQuery</code> и мутации обновления в одном потоке.
        </div>
        <div class="note-card">
          <strong>Практический навык</strong>
          Удобно наблюдать, как данные из GraphQL попадают в форму через
          реактивное состояние Vue.
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from "vue";
import { useTag } from "../composables/useTag";
import { useUpdateTag } from "../composables/useUpdateTag";
import { useRoute } from "vue-router";

const route = useRoute();
const tagId = route.params.id;
const { tag, loading } = useTag(tagId);

const { updateTag } = useUpdateTag();

const tagName = ref("");

watch(
  () => tag.value,
  (newTag) => {
    tagName.value = newTag || "";
  },
  { immediate: true },
);

const handleSubmit = async () => {
  await updateTag({ input: { name: tagName.value }, tagId });
};
</script>
