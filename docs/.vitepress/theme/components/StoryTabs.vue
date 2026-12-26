<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'main', label: '主线' },
  { id: 'extra', label: '番外' },
  { id: 'guide', label: '图鉴与词典' },
  { id: 'theory', label: '游戏理论' },
  { id: 'music', label: '音乐' },
]
const active = ref('main')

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
  <div class="story-tabs" role="tablist" aria-label="剧情分类" @keydown="moveFocus">
    <button
      v-for="tab in tabs"
      :id="`story-tab-${tab.id}`"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-controls="`story-panel-${tab.id}`"
      :aria-selected="active === tab.id"
      :tabindex="active === tab.id ? 0 : -1"
      @click="active = tab.id"
    >{{ tab.label }}</button>
  </div>
  <template v-for="tab in tabs" :key="tab.id">
    <div
      v-if="active === tab.id"
      :id="`story-panel-${tab.id}`"
      role="tabpanel"
      :aria-labelledby="`story-tab-${tab.id}`"
      tabindex="0"
    >
      <slot :name="tab.id" />
    </div>
  </template>
</template>

<style scoped>
.story-tabs {
  display: flex;
  gap: 16px;
  margin: 32px 0;
  border-bottom: 1px solid var(--color-line);
}

.story-tabs button {
  padding: 0 24px;
  min-height: 48px;
  white-space: nowrap;
  border-bottom: 2px solid transparent;
  color: var(--color-muted);
  font-size: 16px;
  font-weight: 500;
}

.story-tabs button:is(:hover, :focus-visible, [aria-selected="true"]) {
  color: var(--color-link);
}

.story-tabs button[aria-selected="true"] {
  border-bottom-color: currentColor;
}

@media (max-width: 600px) {
  .story-tabs {
    gap: 8px;
    justify-content: space-between;
    overflow-x: auto;
  }

  .story-tabs button {
    flex: 1 0 auto;
    padding: 0;
    font-size: 14px;
    outline-offset: -2px;
  }
}
</style>
