<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'codex', label: '图鉴' },
  { id: 'glossary', label: '词典' },
]
const active = ref('codex')
const detailOpen = ref(false)

function setDetailOpen(open) {
  detailOpen.value = open
}

function moveFocus(event) {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
  if (direction === undefined) return
  event.preventDefault()
  const index = tabs.findIndex(tab => tab.id === active.value)
  const next = (index + direction + tabs.length) % tabs.length
  active.value = tabs[next].id
  event.currentTarget.children[next].focus()
}
</script>

<template>
  <div v-show="!detailOpen" class="guide-tabs" role="tablist" aria-label="图鉴与词典分类" @keydown="moveFocus">
    <button
      v-for="tab in tabs"
      :id="`guide-tab-${tab.id}`"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-controls="`guide-panel-${tab.id}`"
      :aria-selected="active === tab.id"
      :tabindex="active === tab.id ? 0 : -1"
      @click="active = tab.id"
    >{{ tab.label }}</button>
  </div>
  <div
    v-for="tab in tabs"
    v-show="active === tab.id"
    :id="`guide-panel-${tab.id}`"
    :key="tab.id"
    role="tabpanel"
    :aria-labelledby="`guide-tab-${tab.id}`"
    tabindex="0"
  >
    <slot :name="tab.id" :set-detail-open="setDetailOpen" />
  </div>
</template>

<style scoped>
.guide-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.guide-tabs button {
  min-height: 40px;
  padding: 0 20px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-muted);
  font-size: 16px;
  font-weight: 500;
}

.guide-tabs button:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.guide-tabs button[aria-selected="true"] {
  color: var(--color-link);
  border-color: currentColor;
}

@media (prefers-reduced-motion: no-preference) {
  .guide-tabs button {
    transition: color var(--duration), border-color var(--duration);
  }

  .guide-tabs ~ [role="tabpanel"] {
    animation: wiki-panel-in var(--duration) ease-out;
  }
}
</style>
