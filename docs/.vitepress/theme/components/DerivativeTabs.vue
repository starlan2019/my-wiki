<script setup>
import { onMounted, ref } from 'vue'

const tabs = [
  { id: 'remakes', label: '重制企划' },
  { id: 'community', label: '社区衍生' },
  { id: 'ip', label: 'IP衍生' },
]
const active = ref('remakes')
let queryLoaded = false

function selectTab(id, syncUrl = true) {
  active.value = id
  if (!syncUrl || !queryLoaded) return
  const url = new URL(window.location.href)
  url.searchParams.set('tab', id)
  window.history.replaceState(window.history.state, '', url)
}

function moveFocus(event) {
  const direction = { ArrowLeft: -1, ArrowRight: 1, Home: 0, End: 0 }[event.key]
  if (direction === undefined) return
  event.preventDefault()
  const index = tabs.findIndex(tab => tab.id === active.value)
  const next = direction === 0
    ? (event.key === 'Home' ? 0 : tabs.length - 1)
    : (index + direction + tabs.length) % tabs.length
  selectTab(tabs[next].id)
  event.currentTarget.children[next].focus()
}

onMounted(() => {
  const tab = new URLSearchParams(window.location.search).get('tab')
  if (tabs.some(item => item.id === tab)) active.value = tab
  queryLoaded = true
})
</script>

<template>
  <div class="derivative-tabs" role="tablist" aria-label="衍生作品分类" @keydown="moveFocus">
    <button
      v-for="tab in tabs"
      :id="`derivative-tab-${tab.id}`"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-controls="`derivative-panel-${tab.id}`"
      :aria-selected="active === tab.id"
      :tabindex="active === tab.id ? 0 : -1"
      @click="selectTab(tab.id)"
    >{{ tab.label }}</button>
  </div>
  <div
    v-for="tab in tabs"
    v-show="active === tab.id"
    :id="`derivative-panel-${tab.id}`"
    :key="tab.id"
    class="derivative-panel"
    role="tabpanel"
    :aria-labelledby="`derivative-tab-${tab.id}`"
    tabindex="0"
  >
    <slot :name="tab.id" />
  </div>
</template>

<style scoped>
.derivative-tabs {
  display: flex;
  gap: 16px;
  margin: 32px 0;
  border-bottom: 1px solid var(--color-line);
}

.derivative-tabs button {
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

.derivative-tabs button:is(:hover, :focus-visible, [aria-selected="true"]) {
  color: var(--color-link);
}

.derivative-tabs button[aria-selected="true"] {
  border-bottom-color: currentColor;
}

.derivative-panel {
  animation: wiki-panel-in var(--duration) ease-out;
}

@media (max-width: 600px) {
  .derivative-tabs {
    gap: 8px;
    justify-content: space-between;
    overflow-x: auto;
  }

  .derivative-tabs button {
    flex: 1 0 auto;
    padding: 0;
    font-size: 14px;
    outline-offset: -2px;
  }
}
</style>
