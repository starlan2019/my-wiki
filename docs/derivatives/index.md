---
title: 衍生作品
aside: false
---

# 衍生作品

<script setup>
import DerivativeTabs from '../.vitepress/theme/components/DerivativeTabs.vue'
import RemakeTabs from '../.vitepress/theme/components/RemakeTabs.vue'
import DerivativeEntries from '../.vitepress/theme/components/DerivativeEntries.vue'

const remakeEntries = {
  works: [
    { id: 'revival', title: '异次元通讯：次元复苏', link: '/derivatives/revival/' },
  ],
  authors: [
    { id: 'qiuyue-revival', title: '秋月和次元复苏', link: '/derivatives/revival/' },
  ],
}
</script>

<DerivativeTabs>
  <template #remakes>
    <RemakeTabs>
      <template #works>
        <DerivativeEntries :items="remakeEntries.works" />
      </template>
      <template #authors>
        <DerivativeEntries :items="remakeEntries.authors" />
      </template>
    </RemakeTabs>
  </template>
  <template #community>
    <p>本栏目内容暂未收录。</p>
  </template>
  <template #ip>
    <p>本栏目内容暂未收录。</p>
  </template>
  <template #related>
    <p>本栏目内容暂未收录。</p>
  </template>
</DerivativeTabs>
