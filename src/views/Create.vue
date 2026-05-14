<template>
  <section class="page">
    <div class="back-row">
      <router-link class="back-link" to="/">← Вернуться к списку тегов</router-link>
    </div>

    <div class="form-layout">
      <form @submit.prevent="handleSubmit" class="form-card">
        <div class="section-head">
          <div class="eyebrow">Create</div>
          <h1>Добавить новый тег</h1>
          <p class="section-copy">
            Простая форма для проверки мутации создания и последующего возврата
            на главную страницу.
          </p>
        </div>

        <label class="field-label">
          <span>Название тега</span>
          <input v-model="tagName" type="text" placeholder="Например, design-system" />
        </label>

        <p class="field-hint">
          После отправки форма использует GraphQL мутацию <code>createTag</code>.
        </p>

        <div class="form-actions">
          <button type="submit" class="primary-button">Создать тег</button>
          <router-link class="secondary-button" to="/about">
            Подробнее о проекте
          </router-link>
        </div>
      </form>

      <aside class="aside-note">
        <div class="note-card">
          <strong>Зачем эта страница</strong>
          Здесь удобно тренировать <code>v-model</code>, отправку формы и
          вызов мутаций через Apollo composables.
        </div>
        <div class="note-card">
          <strong>Что можно проверить</strong>
          Запрос уходит на локальный GraphQL endpoint, а после успешного
          создания приложение делает переход обратно к списку.
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { useCreateTag } from "../composables/useCreateTag";

const { createTag } = useCreateTag();

const tagName = ref("");

const handleSubmit = async () => {
  await createTag({ input: { name: tagName.value } });
};
</script>
