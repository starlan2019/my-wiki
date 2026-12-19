<script setup>
import { computed, ref } from 'vue'
import { activeDetailBack } from '../detailBack.js'

const tabs = [
  { id: 'people', label: '人物' },
  { id: 'organizations', label: '组织' },
]
const active = ref('people')
const detailOpen = computed(() => activeDetailBack.value !== null)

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
  <div v-show="!detailOpen" class="directory-tabs" role="tablist" aria-label="通讯名录分类" @keydown="moveFocus">
    <button
      v-for="tab in tabs"
      :id="`directory-tab-${tab.id}`"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-controls="`directory-panel-${tab.id}`"
      :aria-selected="active === tab.id"
      :tabindex="active === tab.id ? 0 : -1"
      @click="active = tab.id"
    >{{ tab.label }}</button>
  </div>
  <template v-for="tab in tabs" :key="tab.id">
    <div
      v-if="active === tab.id"
      :id="`directory-panel-${tab.id}`"
      class="directory-panel"
      role="tabpanel"
      :aria-labelledby="`directory-tab-${tab.id}`"
      tabindex="0"
    >
      <slot :name="tab.id" />
    </div>
  </template>
</template>

<style scoped>
.directory-tabs {
  display: flex;
  gap: 16px;
  margin: 32px 0;
  border-bottom: 1px solid var(--color-line);
}

.directory-tabs button {
  min-height: 48px;
  padding: 0 24px;
  border-bottom: 2px solid transparent;
  color: var(--color-muted);
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.directory-tabs button:is(:hover, :focus-visible, [aria-selected="true"]) {
  color: var(--color-link);
}

.directory-tabs button[aria-selected="true"] {
  border-bottom-color: currentColor;
}

@media (max-width: 600px) {
  .directory-tabs {
    gap: 8px;
  }

  .directory-tabs button {
    flex: 1;
    padding: 0 16px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .directory-panel {
    animation: wiki-panel-in var(--duration) ease-out;
  }
}
</style>
