<script setup>
import { nextTick, ref } from 'vue'
import { useDetailBack } from '../detailBack.js'
import { theoryArticles as items } from '../theoryArticles.js'

const selected = ref(null)
const panel = ref(null)
const list = ref(null)
let lastIndex = 0

function scrollToPanel() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  panel.value?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
}

async function openItem(item, index) {
  lastIndex = index
  selected.value = item
  await nextTick()
  scrollToPanel()
  panel.value?.querySelector('.theory-title')?.focus({ preventScroll: true })
}

async function closeItem() {
  selected.value = null
  await nextTick()
  scrollToPanel()
  list.value?.children[lastIndex]?.focus({ preventScroll: true })
}

useDetailBack(() => selected.value !== null, closeItem)
</script>

<template>
  <div ref="panel" class="theory-panel">
    <div v-if="!selected" ref="list" class="theory-list">
      <button
        v-for="(item, index) in items"
        :key="item.id"
        type="button"
        class="theory-item"
        @click="openItem(item, index)"
      >
        <span>{{ item.title }}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h17m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </button>
    </div>
    <article v-else class="theory-detail">
      <h2 class="theory-title" tabindex="-1">{{ selected.title }}</h2>
      <p v-for="text in selected.paragraphs" :key="text">{{ text }}</p>
      <section v-for="section in selected.sections" :key="section.title" class="theory-section">
        <h3 class="theory-section-title">{{ section.title }}</h3>
        <ol v-if="section.points" class="theory-points">
          <li v-for="point in section.points" :key="point.label">
            <strong>{{ point.label }}：</strong>{{ point.text }}
          </li>
        </ol>
        <p v-for="text in section.paragraphs" :key="text">{{ text }}</p>
      </section>
    </article>
  </div>
</template>

<style scoped>
.theory-panel {
  scroll-margin-top: 96px;
}

.theory-list {
  display: grid;
  gap: 16px;
}

.theory-item {
  display: flex;
  align-items: center;
  gap: 24px;
  width: 100%;
  min-height: 88px;
  padding: 16px 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  font: 700 20px/1.5 var(--font-display);
  text-align: left;
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.theory-item span {
  flex: 1;
}

.theory-item svg {
  flex: none;
}

.theory-item:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.theory-detail {
  animation: wiki-panel-in var(--duration) ease-out;
}

.theory-detail h2 {
  margin: 32px 0 24px;
  padding: 0;
  border: 0;
  font: 700 32px/1.5 var(--font-display);
}

.theory-detail p {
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

@media (max-width: 600px) {
  .theory-item {
    min-height: 72px;
    padding: 16px;
    font-size: 16px;
  }
}
</style>
