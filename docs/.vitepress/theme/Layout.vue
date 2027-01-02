<script setup>
import { nextTick, onBeforeUnmount, onMounted, watch, computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import HomeScreen from './components/HomeScreen.vue'
import CommentSection from './components/CommentSection.vue'
import { activeDetailBack } from './detailBack.js'

const { Layout } = DefaultTheme
const { frontmatter, page } = useData()
const route = useRoute()

const parentHref = computed(() => {
  const configuredParent = frontmatter.value.parent
  if (typeof configuredParent === 'string' && configuredParent.trim()) {
    return configuredParent.trim()
  }
  const relative = page.value.relativePath.replace(/\\/g, '/').replace(/\.md$/, '').replace(/(^|\/)index$/, '')
  const segments = relative.split('/').filter(Boolean)
  segments.pop()
  return segments.length ? `/${segments.join('/')}/` : '/'
})
const backLabel = '返回上一级'

let stopWatching
let stopDetailWatch
let titleLink = null

function syncTitleLink() {
  const link = document.querySelector('.VPNavBarTitle > a.title')
  if (!link) {
    titleLink = null
    return
  }
  if (link !== titleLink) {
    titleLink?.removeEventListener('click', onTitleClick)
    titleLink = link
    titleLink.addEventListener('click', onTitleClick)
  }
  const href = activeDetailBack.value
    ? window.location.pathname + window.location.search + window.location.hash
    : withBase(parentHref.value)
  link.setAttribute('href', href)
  link.setAttribute('title', backLabel)
}

function onTitleClick(event) {
  if (!activeDetailBack.value) return
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  activeDetailBack.value.close()
}

onMounted(() => {
  syncTitleLink()
  stopWatching = watch(
    [() => page.value.relativePath, () => frontmatter.value.isHome],
    async () => {
      await nextTick()
      syncTitleLink()
    },
  )
  stopDetailWatch = watch(activeDetailBack, syncTitleLink, { flush: 'sync' })
})

onBeforeUnmount(() => {
  stopWatching?.()
  stopDetailWatch?.()
  titleLink?.removeEventListener('click', onTitleClick)
})
</script>

<template>
  <HomeScreen v-if="frontmatter.isHome" />
  <Layout v-else>
    <template #nav-bar-title-before>
      <span class="back-home">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M14 8H2m5-5L2 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        {{ backLabel }}
      </span>
    </template>
    <template #doc-after>
      <CommentSection v-if="frontmatter.comments" :page-path="route.path" />
    </template>
  </Layout>
</template>
