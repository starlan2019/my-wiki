<script setup>
import { withBase } from 'vitepress'

defineProps({
  items: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div class="derivative-entries">
    <a
      v-for="item in items"
      :key="item.id"
      class="derivative-entry"
      :href="withBase(item.link)"
    >
      <span class="derivative-entry-main">
        <span class="derivative-entry-title">{{ item.title }}</span>
        <span v-if="item.tag" class="derivative-entry-tag">{{ item.tag }}</span>
      </span>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 12h17m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5" />
      </svg>
    </a>
  </div>
</template>

<style scoped>
.derivative-entries {
  display: grid;
  gap: 16px;
}

.derivative-entry {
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

.derivative-entry-main {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  min-width: 0;
}

.derivative-entry-tag {
  flex: none;
  padding: 2px 8px;
  border: 1px solid color-mix(in srgb, var(--color-link) 40%, transparent);
  border-radius: var(--radius-tag);
  background: color-mix(in srgb, var(--color-link) 10%, transparent);
  color: var(--color-link);
  font: 500 12px/1.5 var(--font-body);
  white-space: nowrap;
}

.derivative-entry svg {
  flex: none;
}

.derivative-entry:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

@media (max-width: 600px) {
  .derivative-entry {
    min-height: 72px;
    padding: 16px;
    font-size: 16px;
  }
}
</style>
