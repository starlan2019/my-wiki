<script setup>
import { nextTick, ref } from 'vue'
import { useDetailBack } from '../detailBack.js'

const items = [
  {
    id: 'miko-residence',
    title: '关于 Miko 的住址',
    paragraphs: [
      '几乎可以肯定 Miko 住在日本，但是原作中原工作室又加入了大量中国特有的东西，但是日本的权重还是比较大。',
      '仅凭第一章推测的话，大概率是住在要町（Kanamechō）',
    ],
    facts: [
      {
        label: '特点',
        text: '位于池袋西侧，虽靠近商圈但街区保持住宅区特有的宁静。房屋多为低层一户建（日式独栋），街道宽敞且绿化较好，部分住宅带有小花园。',
      },
      {
        label: '交通',
        text: '东京地铁有乐町线/副都心线「要町站」直达池袋（约5分钟），步行至西武百货需10-15分钟。',
      },
    ],
  },
]

const selected = ref(null)
const panel = ref(null)
const list = ref(null)
let lastIndex = 0

function scrollToPanel() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  panel.value?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
}

async function openItem(item, index) {
  lastIndex = index
  selected.value = item
  await nextTick()
  scrollToPanel()
  panel.value?.querySelector('.theory-back')?.focus({ preventScroll: true })
}

async function closeItem() {
  selected.value = null
  await nextTick()
  scrollToPanel()
  list.value?.children[lastIndex]?.focus({ preventScroll: true })
}

useDetailBack(() => selected.value !== null, closeItem)
</script>

<template>
  <div ref="panel" class="theory-panel">
    <div v-if="!selected" ref="list" class="theory-list">
      <button
        v-for="(item, index) in items"
        :key="item.id"
        type="button"
        class="theory-item"
        @click="openItem(item, index)"
      >
        <span>{{ item.title }}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h17m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </button>
    </div>
    <article v-else class="theory-detail">
      <button type="button" class="theory-back" @click="closeItem">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M14 8H2m5-5L2 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        返回游戏理论
      </button>
      <h2>{{ selected.title }}</h2>
      <p v-for="text in selected.paragraphs" :key="text">{{ text }}</p>
      <p v-for="fact in selected.facts" :key="fact.label">
        <strong>{{ fact.label }}：</strong>{{ fact.text }}
      </p>
    </article>
  </div>
</template>

<style scoped>
.theory-panel {
  scroll-margin-top: 96px;
}

.theory-list {
  display: grid;
  gap: 16px;
}

.theory-item {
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
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.theory-item span {
  flex: 1;
}

.theory-item svg {
  flex: none;
}

.theory-item:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.theory-detail {
  animation: wiki-panel-in var(--duration) ease-out;
}

.theory-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  font: 500 14px/1.5 var(--font-body);
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.theory-back:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.theory-detail h2 {
  margin: 32px 0 24px;
  padding: 0;
  border: 0;
  font: 700 32px/1.5 var(--font-display);
}

@media (max-width: 600px) {
  .theory-item {
    min-height: 72px;
    padding: 16px;
    font-size: 16px;
  }
}
</style>
