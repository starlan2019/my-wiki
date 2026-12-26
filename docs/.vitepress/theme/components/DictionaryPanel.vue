<script setup>
import { computed, nextTick, ref } from 'vue'
import { withBase } from 'vitepress'
import { dictionaryEntries } from '../../data/dictionary.js'
import { useDetailBack } from '../detailBack.js'

const emit = defineEmits(['detail-change'])
const entries = dictionaryEntries.map(entry => ({
  ...entry,
  id: entry.id.replace(/^dict_/, ''),
}))
const chapterOrder = ['第一章', '第二章', '第三章', '第四章', '第五章', '第六章', '番外一', '番外二']
const chapterGroups = chapterOrder
  .map(title => ({ title, entries: entries.filter(entry => entry.chapter === title) }))
  .filter(group => group.entries.length)
const activeChapter = ref(chapterGroups[0].title)
const activeChapterIndex = computed(() => chapterGroups.findIndex(group => group.title === activeChapter.value))
const activeGroup = computed(() => chapterGroups[activeChapterIndex.value])
const activeEntries = computed(() => activeGroup.value.entries)
const currentIndex = ref(-1)
const selected = computed(() => currentIndex.value >= 0 ? entries[currentIndex.value] : null)
const selectedResearch = computed(() => {
  const research = selected.value?.research
  if (!research) return null
  return { images: [], ...(typeof research === 'string' ? { text: research } : research) }
})
const previousEntry = computed(() => currentIndex.value > 0 ? entries[currentIndex.value - 1] : null)
const nextEntry = computed(() => currentIndex.value >= 0 && currentIndex.value < entries.length - 1
  ? entries[currentIndex.value + 1]
  : null)
const panel = ref(null)
const list = ref(null)
let lastEntryId = ''

function scrollToPanel() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  panel.value?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
}

function selectChapter(title) {
  activeChapter.value = title
}

function moveChapterFocus(event) {
  const direction = { ArrowLeft: -1, ArrowRight: 1, Home: 0, End: 0 }[event.key]
  if (direction === undefined) return
  event.preventDefault()
  const next = direction === 0
    ? (event.key === 'Home' ? 0 : chapterGroups.length - 1)
    : (activeChapterIndex.value + direction + chapterGroups.length) % chapterGroups.length
  activeChapter.value = chapterGroups[next].title
  event.currentTarget.children[next].focus()
}

async function openEntry(entry) {
  lastEntryId = entry.id
  currentIndex.value = entries.indexOf(entry)
  activeChapter.value = entry.chapter
  emit('detail-change', true)
  await nextTick()
  scrollToPanel()
  panel.value?.querySelector('.detail-name')?.focus({ preventScroll: true })
}

async function closeEntry() {
  currentIndex.value = -1
  emit('detail-change', false)
  await nextTick()
  scrollToPanel()
  list.value?.querySelector(`[data-entry-id="${lastEntryId}"]`)?.focus({ preventScroll: true })
}

async function goToEntry(index) {
  if (index < 0 || index >= entries.length) return
  currentIndex.value = index
  lastEntryId = entries[index].id
  activeChapter.value = entries[index].chapter
  await nextTick()
  scrollToPanel()
}

useDetailBack(() => selected.value !== null, closeEntry)
</script>

<template>
  <div ref="panel" class="dictionary-panel">
    <template v-if="!selected">
      <div
        class="dictionary-chapters"
        role="tablist"
        aria-label="词典章节"
        @keydown="moveChapterFocus"
      >
        <button
          v-for="(group, index) in chapterGroups"
          :id="`dictionary-chapter-${index}`"
          :key="group.title"
          type="button"
          role="tab"
          aria-controls="dictionary-list-panel"
          :aria-selected="activeGroup.title === group.title"
          :aria-label="`${group.title}，${group.entries.length} 条`"
          :tabindex="activeGroup.title === group.title ? 0 : -1"
          @click="selectChapter(group.title)"
        >
          <span>{{ group.title }}</span>
          <span class="dictionary-chapter-count" aria-hidden="true">{{ group.entries.length }}</span>
        </button>
      </div>
      <p class="dictionary-count">共 {{ entries.length }} 条</p>
      <div
        id="dictionary-list-panel"
        :key="activeGroup.title"
        ref="list"
        class="dictionary-list"
        role="tabpanel"
        :aria-labelledby="`dictionary-chapter-${activeChapterIndex}`"
      >
        <button
          v-for="entry in activeEntries"
          :key="entry.id"
          :data-entry-id="entry.id"
          type="button"
          class="dictionary-entry"
          :aria-label="`${entry.id}，${entry.name}，${entry.chapter}，查看词条`"
          @click="openEntry(entry)"
        >
          <span class="entry-id">{{ entry.id }}</span>
          <span class="entry-name">{{ entry.name }}</span>
        </button>
      </div>
    </template>
    <article v-else class="dictionary-detail">
      <header class="detail-header">
        <p class="detail-meta">
          <span class="entry-id">{{ selected.id }}</span>
          <span class="detail-chapter">{{ selected.chapter }}</span>
        </p>
        <h2 :id="`dictionary-title-${selected.id}`" class="detail-name" tabindex="-1">{{ selected.name }}</h2>
      </header>
      <p class="entry-content">{{ selected.content }}</p>
      <section v-if="selectedResearch" class="entry-research" :aria-labelledby="`dictionary-research-${selected.id}`">
        <h3 :id="`dictionary-research-${selected.id}`" class="research-title">考据</h3>
        <p v-if="selectedResearch.text" class="research-content">{{ selectedResearch.text }}</p>
        <figure v-for="image in selectedResearch.images" :key="image.src" class="research-figure">
          <img
            :src="withBase(image.src)"
            :alt="image.alt"
            :width="image.width"
            :height="image.height"
            loading="lazy"
            decoding="async"
          >
          <figcaption v-if="image.caption">{{ image.caption }}</figcaption>
        </figure>
      </section>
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

.dictionary-chapters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.dictionary-chapters button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--color-muted);
  font: 500 14px/1.5 var(--font-body);
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration), background-color var(--duration);
}

.dictionary-chapters button:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.dictionary-chapters button[aria-selected="true"] {
  color: var(--color-link);
  border-color: currentColor;
  background: var(--color-surface);
}

.dictionary-chapter-count {
  color: var(--color-muted);
  font-size: 12px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.dictionary-chapters button[aria-selected="true"] .dictionary-chapter-count {
  color: currentColor;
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
  grid-template-columns: auto minmax(0, 1fr);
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

.dictionary-entry:is(:hover, :focus-visible) .entry-id {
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

.entry-research {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--color-line);
}

.research-title {
  margin: 0 0 12px;
  padding: 0;
  border: 0;
  color: var(--color-link);
  font: 700 20px/1.5 var(--font-display);
}

.research-content {
  margin: 0;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 2;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.research-figure {
  margin: 24px 0 0;
}

.research-figure img {
  display: block;
  max-width: 100%;
  height: auto;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
}

.research-figure figcaption {
  margin-top: 8px;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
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
