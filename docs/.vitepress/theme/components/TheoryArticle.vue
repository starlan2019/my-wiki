<script setup>
import { computed } from 'vue'
import { theoryArticles } from '../theoryArticles.js'

const props = defineProps({
  articleId: {
    type: String,
    required: true,
  },
})

const article = computed(() => theoryArticles.find(item => item.id === props.articleId))
</script>

<template>
  <article v-if="article" class="theory-article">
    <h1 class="theory-article-title">{{ article.title }}</h1>
    <p v-for="text in article.paragraphs" :key="text">{{ text }}</p>
    <section v-for="section in article.sections" :key="section.title" class="theory-section">
      <h2 class="theory-section-title">{{ section.title }}</h2>
      <ol v-if="section.points" class="theory-points">
        <li v-for="point in section.points" :key="point.label">
          <strong>{{ point.label }}：</strong>{{ point.text }}
        </li>
      </ol>
      <p v-for="text in section.paragraphs" :key="text">{{ text }}</p>
    </section>
  </article>
</template>

<style scoped>
.theory-article-title {
  margin: 0 0 24px;
  padding: 0;
  border: 0;
  font: 700 32px/1.5 var(--font-display);
}

.theory-article p {
  margin: 0 0 16px;
  line-height: 1.9;
}

.theory-section {
  margin-top: 32px;
}

.theory-section-title {
  margin: 0 0 12px;
  padding: 0;
  border: 0;
  font: 700 22px/1.5 var(--font-display);
}

.theory-points {
  display: grid;
  gap: 12px;
  margin: 0;
  padding-left: 24px;
  line-height: 1.9;
}

.theory-points li {
  padding-left: 4px;
}

.theory-points li::marker {
  color: var(--color-muted);
}

.theory-points strong {
  font-weight: 600;
}
</style>
