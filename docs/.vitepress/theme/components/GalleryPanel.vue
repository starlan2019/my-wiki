<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'
import galleryGroups from '../../data/gallery.json'

const groups = galleryGroups
const activeId = ref(groups[0].id)
const activeGroup = computed(() => groups.find(group => group.id === activeId.value))
const filters = ref(null)
const panel = ref(null)
const viewer = ref(null)
const viewIndex = ref(null)
let openedIndex = 0

const currentImage = computed(() => viewIndex.value === null
  ? null
  : activeGroup.value.items[viewIndex.value])
const previousImage = computed(() => viewIndex.value > 0)
const nextImage = computed(() => viewIndex.value !== null
  && viewIndex.value < activeGroup.value.items.length - 1)

function selectGroup(id) {
  activeId.value = id
}

function moveFocus(event) {
  const direction = { ArrowLeft: -1, ArrowRight: 1, Home: 0, End: 0 }[event.key]
  if (direction === undefined) return
  event.preventDefault()
  const index = groups.findIndex(group => group.id === activeId.value)
  const next = direction === 0
    ? (event.key === 'Home' ? 0 : groups.length - 1)
    : (index + direction + groups.length) % groups.length
  activeId.value = groups[next].id
  event.currentTarget.children[next].focus()
}

async function openViewer(index) {
  openedIndex = index
  viewIndex.value = index
  await nextTick()
  if (!viewer.value?.open) viewer.value?.showModal()
  document.documentElement.style.overflow = 'hidden'
}

function stepViewer(offset) {
  if (viewIndex.value === null) return
  const next = viewIndex.value + offset
  if (next >= 0 && next < activeGroup.value.items.length) viewIndex.value = next
}

function closeViewer() {
  viewer.value?.close()
}

function onViewerClosed() {
  viewIndex.value = null
  document.documentElement.style.overflow = ''
  nextTick(() => {
    panel.value?.querySelectorAll('.gallery-thumb')[openedIndex]?.focus({ preventScroll: true })
  })
}

function onViewerClick(event) {
  if (event.target === viewer.value) closeViewer()
}

onBeforeUnmount(() => {
  if (viewer.value?.open) viewer.value.close()
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div ref="panel" class="gallery-panel">
    <div
      ref="filters"
      class="gallery-filters"
      role="tablist"
      aria-label="图鉴章节"
      @keydown="moveFocus"
    >
      <button
        v-for="group in groups"
        :id="`gallery-tab-${group.id}`"
        :key="group.id"
        type="button"
        role="tab"
        aria-controls="gallery-panel"
        :aria-selected="activeId === group.id"
        :tabindex="activeId === group.id ? 0 : -1"
        @click="selectGroup(group.id)"
      >{{ group.title }}</button>
    </div>
    <p class="gallery-meta">
      <span>共 {{ activeGroup.items.length }} 张</span>
      <span>点击缩略图查看原图</span>
    </p>
    <div
      id="gallery-panel"
      :key="activeGroup.id"
      class="gallery-grid"
      role="tabpanel"
      :aria-labelledby="`gallery-tab-${activeId}`"
    >
      <button
        v-for="(item, index) in activeGroup.items"
        :key="item.code"
        type="button"
        class="gallery-thumb"
        :aria-label="`${activeGroup.title} ${item.code}，查看原图`"
        @click="openViewer(index)"
      >
        <span class="thumb-frame">
          <img
            :src="withBase(item.thumb)"
            :width="item.thumbWidth"
            :height="item.thumbHeight"
            :alt="`${activeGroup.title}图鉴 ${item.code}`"
            loading="lazy"
            decoding="async"
          >
        </span>
        <span class="thumb-code">{{ item.code }}</span>
      </button>
    </div>

    <dialog
      ref="viewer"
      class="gallery-viewer"
      aria-labelledby="gallery-viewer-caption"
      @close="onViewerClosed"
      @click="onViewerClick"
      @keydown.left.prevent="stepViewer(-1)"
      @keydown.right.prevent="stepViewer(1)"
    >
      <div
        v-if="currentImage"
        class="viewer-panel"
        :class="{ 'viewer-panel--note': currentImage.note }"
      >
        <div class="viewer-top">
          <p id="gallery-viewer-caption" class="viewer-caption" aria-live="polite">
            <strong>{{ activeGroup.title }}</strong> · {{ currentImage.code }}
            <span>（{{ viewIndex + 1 }} / {{ activeGroup.items.length }}）</span>
          </p>
          <button type="button" class="viewer-control viewer-close" @click="closeViewer">关闭</button>
        </div>
        <div class="viewer-stage">
          <img
            :src="withBase(currentImage.full)"
            :width="currentImage.width"
            :height="currentImage.height"
            :alt="`${activeGroup.title}图鉴 ${currentImage.code} 原图`"
            decoding="async"
          >
        </div>
        <p v-if="currentImage.note" class="viewer-note" role="note" aria-live="polite">
          {{ currentImage.note }}
        </p>
        <div class="viewer-nav">
          <button type="button" class="viewer-control" :disabled="!previousImage" @click="stepViewer(-1)">← 上一张</button>
          <button type="button" class="viewer-control" :disabled="!nextImage" @click="stepViewer(1)">下一张 →</button>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.gallery-panel {
  scroll-margin-top: 96px;
}

.gallery-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.gallery-filters button {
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

.gallery-filters button:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.gallery-filters button[aria-selected="true"] {
  color: var(--color-link);
  border-color: currentColor;
  background: var(--color-surface);
}

.gallery-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 16px;
  margin: 0 0 16px;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 16px;
  animation: wiki-panel-in var(--duration) ease-out;
}

.gallery-thumb {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-muted);
  font: 500 14px/1.5 ui-monospace, 'Cascadia Mono', Consolas, monospace;
  text-align: left;
  cursor: pointer;
}

.thumb-frame {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  transition: border-color var(--duration);
}

.thumb-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.thumb-code {
  padding-inline: 4px;
  letter-spacing: 0.04em;
}

.gallery-thumb:is(:hover, :focus-visible) {
  color: var(--color-link);
}

.gallery-thumb:is(:hover, :focus-visible) .thumb-frame {
  border-color: currentColor;
}

.gallery-viewer {
  width: min(1100px, calc(100vw - 32px));
  max-width: none;
  max-height: calc(100dvh - 32px);
  margin: auto;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-container);
  background: var(--color-canvas);
  color: var(--color-ink);
}

.gallery-viewer::backdrop {
  background: color-mix(in srgb, var(--color-canvas) 90%, transparent);
}

.viewer-panel {
  display: flex;
  flex-direction: column;
  max-height: calc(100dvh - 34px);
}

.viewer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex: none;
  padding: 16px 24px;
  border-bottom: 1px solid var(--color-line);
}

.viewer-caption {
  margin: 0;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
}

.viewer-caption strong {
  color: var(--color-ink);
  font-weight: 600;
}

.viewer-control {
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  font: 500 14px/1.5 var(--font-body);
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.viewer-control:not(:disabled):is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.viewer-control:disabled {
  color: var(--color-muted);
  cursor: default;
  opacity: 0.45;
}

.viewer-stage {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-height: 0;
  padding: 16px;
  overflow: auto;
  background: var(--color-surface);
}

.viewer-stage img {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: calc(100dvh - 200px);
  object-fit: contain;
}

.viewer-panel--note .viewer-stage img {
  max-height: calc(100dvh - 256px);
}

.viewer-note {
  flex: none;
  margin: 0;
  padding: 8px 24px;
  border-top: 1px solid var(--color-line);
  color: var(--color-ink);
  font-size: 14px;
  line-height: 24px;
}

.viewer-nav {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex: none;
  padding: 16px 24px;
  border-top: 1px solid var(--color-line);
}

@media (max-width: 600px) {
  .gallery-grid {
    gap: 12px;
  }

  .viewer-top,
  .viewer-nav {
    padding-inline: 16px;
  }

  .viewer-stage {
    padding: 8px;
  }

  .viewer-stage img {
    max-height: calc(100dvh - 190px);
  }

  .viewer-panel--note .viewer-stage img {
    max-height: calc(100dvh - 238px);
  }

  .viewer-note {
    padding-inline: 16px;
  }
}
</style>
