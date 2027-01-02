<script setup>
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

const index = ref(0)
const current = computed(() => props.items[index.value] ?? null)
const hasMultiple = computed(() => props.items.length > 1)

watch(() => props.items.length, (length) => {
  if (index.value >= length) index.value = 0
})

function step(offset) {
  const length = props.items.length
  if (length < 2) return
  index.value = (index.value + offset + length) % length
}
</script>

<template>
  <div v-if="current" class="screenshot-carousel" role="region" aria-label="游戏截图">
    <div
      class="screenshot-stage"
      @keydown.left.prevent="step(-1)"
      @keydown.right.prevent="step(1)"
    >
      <button
        type="button"
        class="screenshot-arrow screenshot-arrow-prev"
        aria-label="上一张截图"
        :disabled="!hasMultiple"
        @click="step(-1)"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 12H4m7-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <img
        class="screenshot-image"
        :src="withBase(current.src)"
        :alt="current.alt || '游戏截图'"
        :width="current.width"
        :height="current.height"
        decoding="async"
      >
      <button
        type="button"
        class="screenshot-arrow screenshot-arrow-next"
        aria-label="下一张截图"
        :disabled="!hasMultiple"
        @click="step(1)"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h17m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>
    <div class="screenshot-meta" aria-live="polite">
      <div class="screenshot-copy">
        <p class="screenshot-caption">{{ current.caption }}</p>
        <p v-if="current.version || current.note" class="screenshot-source">
          <template v-if="current.version">{{ current.version }}</template>
          <template v-if="current.version && current.note"> · </template>
          <template v-if="current.note">{{ current.note }}</template>
        </p>
      </div>
      <span class="screenshot-count">{{ index + 1 }} / {{ items.length }}</span>
    </div>
  </div>
  <div v-else class="screenshot-empty" role="status">游戏截图待补充。</div>
</template>

<style scoped>
.screenshot-carousel {
  max-width: 520px;
  margin-inline: auto;
}

.screenshot-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-container);
  background: var(--color-surface);
}

.screenshot-image {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: clamp(280px, 54vh, 480px);
  border-radius: var(--radius-control);
  object-fit: contain;
}

.screenshot-arrow {
  position: absolute;
  top: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  background: color-mix(in srgb, var(--color-canvas) 84%, transparent);
  color: var(--color-ink);
  cursor: pointer;
  transform: translateY(-50%);
  transition: color var(--duration), border-color var(--duration);
}

.screenshot-arrow-prev {
  left: 12px;
}

.screenshot-arrow-next {
  right: 12px;
}

.screenshot-arrow:not(:disabled):is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.screenshot-arrow:disabled {
  cursor: default;
  opacity: 0.35;
}

.screenshot-meta {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-top: 12px;
}

.screenshot-copy {
  flex: 1;
  min-width: 0;
}

.screenshot-caption {
  margin: 0;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.8;
}

.screenshot-source {
  margin: 2px 0 0;
  color: var(--color-muted);
  font-size: 12px;
  line-height: 1.6;
}

.screenshot-count {
  flex: none;
  color: var(--color-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.screenshot-empty {
  display: grid;
  place-items: center;
  max-width: 520px;
  min-height: 180px;
  margin-inline: auto;
  padding: 24px;
  border: 1px dashed var(--color-line);
  border-radius: var(--radius-container);
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.8;
}

@media (max-width: 600px) {
  .screenshot-stage {
    padding: 12px;
  }

  .screenshot-image {
    max-height: min(64vh, 520px);
  }

  .screenshot-arrow {
    width: 36px;
    height: 36px;
  }

  .screenshot-arrow-prev {
    left: 8px;
  }

  .screenshot-arrow-next {
    right: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .screenshot-arrow {
    transition: none;
  }
}
</style>
