import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '异次元通讯 Wiki',
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ],
  themeConfig: {
    logo: {
      src: '/assets/logo.webp',
      alt: '异次元通讯 Wiki',
      width: 960,
      height: 271,
    },
    siteTitle: false,
    sidebar: {
      '/story/': [{ text: '通讯回忆', link: '/story/' }],
      '/glossary/': [{ text: '词典备忘', link: '/glossary/' }],
      '/gallery/': [{ text: '我的相册', link: '/gallery/' }],
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    skipToContentLabel: '跳到正文',
  },
})
