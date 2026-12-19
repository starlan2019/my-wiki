import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '异次元通讯 Wiki',
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ],
  themeConfig: {
    sidebar: {
      '/story/': [{ text: '剧情纪事', link: '/story/' }],
      '/characters/': [{ text: '通讯名录', link: '/characters/' }],
      '/history/': [{ text: '次元编年', link: '/history/' }],
      '/remakes/': [{ text: '重制企划', link: '/remakes/' }],
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    skipToContentLabel: '跳到正文',
  },
})
