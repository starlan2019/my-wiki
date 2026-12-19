<script setup>
import { computed, nextTick, ref } from 'vue'
import { dictionaryEntries } from '../../data/dictionary.js'
import { useDetailBack } from '../detailBack.js'

const emit = defineEmits(['detail-change'])
const entries = dictionaryEntries.map(entry => ({
  ...entry,
  id: entry.id.replace(/^dict_/, ''),
}))
const currentIndex = ref(-1)
const selected = computed(() => currentIndex.value >= 0 ? entries[currentIndex.value] : null)
const previousEntry = computed(() => currentIndex.value > 0 ? entries[currentIndex.value - 1] : null)
const nextEntry = computed(() => currentIndex.value >= 0 && currentIndex.value < entries.length - 1
  ? entries[currentIndex.value + 1]
  : null)
const panel = ref(null)
const list = ref(null)
let lastIndex = 0

function scrollToPanel() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  panel.value?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
}

async function openEntry(entry, index) {
  lastIndex = index
  currentIndex.value = index
  emit('detail-change', true)
  await nextTick()
  scrollToPanel()
  panel.value?.querySelector('.dictionary-back')?.focus({ preventScroll: true })
}

async function closeEntry() {
  currentIndex.value = -1
  emit('detail-change', false)
  await nextTick()
  scrollToPanel()
  list.value?.children[lastIndex]?.focus({ preventScroll: true })
}

async function goToEntry(index) {
  if (index < 0 || index >= entries.length) return
  currentIndex.value = index
  await nextTick()
  scrollToPanel()
}

useDetailBack(() => selected.value !== null, closeEntry)
</script>

<template>
  <div ref="panel" class="dictionary-panel">
    <template v-if="!selected">
      <p class="dictionary-count">共 {{ entries.length }} 条</p>
      <div ref="list" class="dictionary-list">
        <button
          v-for="(entry, index) in entries"
          :key="entry.id"
          type="button"
          class="dictionary-entry"
          :aria-label="`${entry.id}，${entry.name}，${entry.chapter}，查看词条`"
          @click="openEntry(entry, index)"
        >
          <span class="entry-id">{{ entry.id }}</span>
          <span class="entry-name">{{ entry.name }}</span>
          <span class="entry-chapter">{{ entry.chapter }}</span>
        </button>
      </div>
    </template>
    <article v-else class="dictionary-detail">
      <button type="button" class="dictionary-back" @click="closeEntry">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M14 8H2m5-5L2 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        返回词典
      </button>
      <header class="detail-header">
        <p class="detail-meta">
          <span class="entry-id">{{ selected.id }}</span>
          <span class="detail-chapter">{{ selected.chapter }}</span>
        </p>
        <h2 :id="`dictionary-title-${selected.id}`" class="detail-name">{{ selected.name }}</h2>
      </header>
      <p class="entry-content">{{ selected.content }}</p>
      <nav class="entry-nav" aria-label="词条翻页">
        <button
          type="button"
          class="entry-nav-button"
          :disabled="!previousEntry"
          @click="goToEntry(currentIndex - 1)"
        >
          <span class="nav-direction">← 上一个词条</span>
          <span v-if="previousEntry" class="nav-entry">{{ previousEntry.id }} {{ previousEntry.name }}</span>
        </button>
        <button
          type="button"
          class="entry-nav-button entry-nav-next"
          :disabled="!nextEntry"
          @click="goToEntry(currentIndex + 1)"
        >
          <span class="nav-direction">下一个词条 →</span>
          <span v-if="nextEntry" class="nav-entry">{{ nextEntry.id }} {{ nextEntry.name }}</span>
        </button>
      </nav>
    </article>
  </div>
</template>

<style scoped>
.dictionary-panel {
  scroll-margin-top: 96px;
}

.dictionary-count {
  margin: 0 0 16px;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
}

.dictionary-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.dictionary-entry {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  width: 100%;
  min-height: 72px;
  padding: 16px 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.dictionary-entry:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.dictionary-entry:is(:hover, :focus-visible) :is(.entry-id, .entry-chapter) {
  color: currentColor;
}

.dictionary-entry:active {
  background: var(--color-canvas);
}

.entry-id {
  color: var(--color-muted);
  font: 500 14px/24px ui-monospace, 'Cascadia Mono', Consolas, monospace;
}

.entry-name {
  font: 700 20px/1.5 var(--font-display);
  overflow-wrap: anywhere;
}

.entry-chapter {
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
  white-space: nowrap;
}

.dictionary-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  font: 500 14px/1.5 var(--font-body);
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.dictionary-back:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.detail-header {
  margin: 32px 0;
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  margin: 0 0 8px;
}

.detail-chapter {
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
}

.detail-name {
  margin: 0;
  padding: 0;
  border: 0;
  color: var(--color-ink);
  font: 700 32px/1.5 var(--font-display);
  overflow-wrap: anywhere;
}

.entry-content {
  margin: 0;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 2;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.entry-nav {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--color-line);
}

.entry-nav-button {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 16px 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  text-align: left;
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.entry-nav-next {
  align-items: flex-end;
  grid-column: 2;
  text-align: right;
}

.entry-nav-button:not(:disabled):is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.entry-nav-button:not(:disabled):is(:hover, :focus-visible) .nav-entry {
  color: currentColor;
}

.entry-nav-button:disabled {
  color: var(--color-muted);
  cursor: default;
  opacity: 0.45;
}

.nav-direction {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
}

.nav-entry {
  color: var(--color-muted);
  font: 700 16px/1.5 var(--font-display);
  overflow-wrap: anywhere;
}

@media (max-width: 720px) {
  .dictionary-list {
    grid-template-columns: 1fr;
  }

  .dictionary-entry {
    gap: 8px 16px;
    padding: 16px;
  }

  .entry-nav {
    grid-template-columns: 1fr;
  }

  .entry-nav-next {
    grid-column: 1;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .dictionary-list,
  .dictionary-detail {
    animation: wiki-panel-in var(--duration) ease-out;
  }
}
</style>
