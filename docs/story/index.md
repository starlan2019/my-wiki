---
title: 剧情纪事
aside: false
sidebar: false
prev: false
next: false
---

# 剧情纪事

<script setup>
import StoryTabs from '../.vitepress/theme/components/StoryTabs.vue'
import ChapterList from '../.vitepress/theme/components/ChapterList.vue'
import GuideTabs from '../.vitepress/theme/components/GuideTabs.vue'
import DictionaryPanel from '../.vitepress/theme/components/DictionaryPanel.vue'
import GalleryPanel from '../.vitepress/theme/components/GalleryPanel.vue'
import TheoryPanel from '../.vitepress/theme/components/TheoryPanel.vue'
import MusicPanel from '../.vitepress/theme/components/MusicPanel.vue'

const extraChapters = [
  {
    items: [
      { text: '番外一：你要来我家吃蛋糕吗', link: '/story/extra-1/' },
      { text: '番外二：令人羞耻的游戏惩罚', link: '/story/extra-2/' },
    ],
  },
]
</script>

<StoryTabs>
  <template #main>
    <h2 class="story-overview">剧情梗概</h2>
    <ChapterList />
  </template>
  <template #extra>
    <h2 class="story-overview">剧情梗概</h2>
    <ChapterList :groups="extraChapters" />
  </template>
  <template #guide>
    <GuideTabs>
      <template #codex>
        <GalleryPanel />
      </template>
      <template #glossary="{ setDetailOpen }">
        <DictionaryPanel @detail-change="setDetailOpen" />
      </template>
    </GuideTabs>
  </template>
  <template #theory>
    <TheoryPanel />
  </template>
  <template #music>
    <MusicPanel />
  </template>
</StoryTabs>

<style scoped>
h2.story-overview {
  margin: 0 0 24px;
  padding: 0;
  border: none;
}

</style>
