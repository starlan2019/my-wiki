<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'works', label: '重置/重制作品' },
  { id: 'authors', label: '作者们' },
]
const active = ref(tabs[0].id)

function moveFocus(event) {
  const direction = { ArrowLeft: -1, ArrowRight: 1, Home: 0, End: 0 }[event.key]
  if (direction === undefined) return
  event.preventDefault()
  const index = tabs.findIndex(tab => tab.id === active.value)
  const next = direction === 0
    ? (event.key === 'Home' ? 0 : tabs.length - 1)
    : (index + direction + tabs.length) % tabs.length
  active.value = tabs[next].id
  event.currentTarget.children[next].focus()
}
</script>

<template>
  <div class="remake-tabs" role="tablist" aria-label="重制企划分类" @keydown="moveFocus">
    <button
      v-for="tab in tabs"
      :id="`remake-tab-${tab.id}`"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-controls="`remake-panel-${tab.id}`"
      :aria-selected="active === tab.id"
      :tabindex="active === tab.id ? 0 : -1"
      @click="active = tab.id"
    >{{ tab.label }}</button>
  </div>
  <div
    v-for="tab in tabs"
    v-show="active === tab.id"
    :id="`remake-panel-${tab.id}`"
    :key="tab.id"
    class="remake-panel"
    role="tabpanel"
    :aria-labelledby="`remake-tab-${tab.id}`"
    tabindex="0"
  >
    <slot :name="tab.id" />
  </div>
</template>

<style scoped>
.remake-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.remake-tabs button {
  min-height: 38px;
  padding: 0 16px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--color-muted);
  font: 500 14px/1.5 var(--font-body);
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration), background-color var(--duration);
}

.remake-tabs button:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.remake-tabs button[aria-selected="true"] {
  color: var(--color-link);
  border-color: currentColor;
  background: var(--color-surface);
}

.remake-panel {
  animation: wiki-panel-in var(--duration) ease-out;
}

@media (max-width: 600px) {
  .remake-tabs button {
    min-height: 36px;
    padding: 0 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .remake-panel {
    animation: none;
  }
}
</style>
