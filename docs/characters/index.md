---
title: 通讯名录
aside: false
---

# 通讯名录

<script setup>
import CharacterDirectory from '../.vitepress/theme/components/CharacterDirectory.vue'
import DirectoryTabs from '../.vitepress/theme/components/DirectoryTabs.vue'
import OrganizationDirectory from '../.vitepress/theme/components/OrganizationDirectory.vue'
</script>

<DirectoryTabs>
  <template #people>
    <CharacterDirectory />
  </template>
  <template #organizations>
    <OrganizationDirectory />
  </template>
</DirectoryTabs>
