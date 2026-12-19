<script setup>
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import HomeScreen from './components/HomeScreen.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
</script>

<template>
  <HomeScreen v-if="frontmatter.isHome" />
  <Layout v-else>
    <template #nav-bar-title-before>
      <span class="back-home">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M14 8H2m5-5L2 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        返回首页
      </span>
    </template>
  </Layout>
</template>
