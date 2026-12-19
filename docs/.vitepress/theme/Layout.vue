<script setup>
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import HomeScreen from './components/HomeScreen.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
</script>

<template>
  <HomeScreen v-if="frontmatter.isHome" />
  <Layout v-else />
</template>
