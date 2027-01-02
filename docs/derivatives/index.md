---
title: 相关作品
aside: false
---

# 相关作品

<script setup>
import DerivativeTabs from '../.vitepress/theme/components/DerivativeTabs.vue'
import RemakeTabs from '../.vitepress/theme/components/RemakeTabs.vue'
import IpTabs from '../.vitepress/theme/components/IpTabs.vue'
import DerivativeEntries from '../.vitepress/theme/components/DerivativeEntries.vue'

const remakeEntries = {
  works: [
    { id: 'revival', title: '异次元通讯：次元复苏', link: '/derivatives/revival/', tag: '重置版' },
    { id: 're', title: '异次元通讯RE', link: '/derivatives/re/', tag: '重制版' },
  ],
  authors: [
    { id: 'qiuyue-revival', title: '秋月和次元复苏', link: '/derivatives/revival/' },
    { id: 'lenz', title: 'Lenz', link: '/derivatives/re/' },
  ],
}

const ipEntries = {
  official: [
    { id: 'official-manga', title: '《异次元通讯》官方漫画', link: '/derivatives/ip/official-manga/' },
  ],
}

const relatedEntries = [
  { id: 'ciyuanshe', title: '次元社', link: '/derivatives/ciyuanshe/' },
]
</script>

<DerivativeTabs>
  <template #original>
    <p>由于官方作品不同版本较多，亟需补充</p>
  </template>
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
  <template #ip>
    <IpTabs>
      <template #official>
        <DerivativeEntries :items="ipEntries.official" />
      </template>
      <template #fanmade>
        <p>本栏目内容暂未收录。</p>
      </template>
    </IpTabs>
  </template>
  <template #related>
    <DerivativeEntries :items="relatedEntries" />
  </template>
</DerivativeTabs>
