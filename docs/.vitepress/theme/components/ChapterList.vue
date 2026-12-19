<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const props = defineProps({ groups: Array })
const { theme } = useData()
const seasons = computed(() => props.groups ?? theme.value.sidebar['/story/'])
</script>

<template>
  <section v-for="season in seasons" :key="season.text || season.items[0].link" class="season">
    <h2 v-if="season.text">{{ season.text }}</h2>
    <a v-for="chapter in season.items" :key="chapter.link" class="chapter" :href="withBase(chapter.link)">
      <img v-if="chapter.cover" :src="withBase(chapter.cover)" alt="" loading="lazy" />
      <span>{{ chapter.text }}</span>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 12h17m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5" />
      </svg>
    </a>
  </section>
</template>

<style scoped>
.season {
  display: grid;
  gap: 16px;
}

.season + .season { margin-top: 40px; }

.season h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 20px;
}

.season .chapter {
  display: flex;
  align-items: center;
  gap: 24px;
  min-height: 88px;
  padding: 16px 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  text-decoration: none;
  font: 700 20px/1.5 var(--font-display);
  transition: color var(--duration), border-color var(--duration);
}

.season .chapter:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.chapter svg {
  flex: none;
  margin-left: auto;
}

.chapter img {
  width: 112px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--radius-tag);
}

@media (max-width: 600px) {
  .season .chapter {
    flex-wrap: wrap;
    gap: 8px;
    min-height: 72px;
    padding: 16px;
    font-size: 16px;
  }

  .chapter span { flex: 1; }
  .chapter img { width: 100%; }
}
</style>
