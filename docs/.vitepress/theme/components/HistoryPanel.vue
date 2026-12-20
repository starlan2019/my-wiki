<script setup>
import { withBase } from 'vitepress'

const items = [
  { id: 'development-operations', title: '开发运营史：异次元通讯的前世今生', link: '/history/development-operations/' },
  { id: 'ecosystem-exploration', title: '生态拓荒与未竟之途：睿果科技的“互动阅读”野望', link: '/history/ecosystem-exploration/' },
]
</script>

<template>
  <div class="history-panel">
    <div class="history-list">
      <a
        v-for="item in items"
        :key="item.id"
        class="history-item"
        :href="withBase(item.link)"
      >
        <span>{{ item.title }}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h17m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </a>
    </div>
  </div>
</template>

<style scoped>
.history-list {
  display: grid;
  gap: 16px;
}

.history-item {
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
  text-decoration: none;
  transition: color var(--duration), border-color var(--duration);
}

.history-item span {
  flex: 1;
}

.history-item svg {
  flex: none;
}

.history-item:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

@media (max-width: 600px) {
  .history-item {
    min-height: 72px;
    padding: 16px;
    font-size: 16px;
  }
}
</style>
