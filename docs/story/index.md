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
</script>

<StoryTabs>
  <template #main>
    <h2 class="story-overview">剧情梗概</h2>
    <ChapterList />
  </template>
  <template #extra>
    <p>暂未收录番外剧情。</p>
  </template>
  <template #guide>
    <p>暂未收录图鉴与词典条目。</p>
  </template>
  <template #theory>
    <p>暂未收录游戏理论。</p>
  </template>
</StoryTabs>

<style scoped>
h2.story-overview {
  margin: 0 0 24px;
  padding: 0;
  border: none;
}
</style>
