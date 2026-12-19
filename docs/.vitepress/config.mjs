import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '异次元通讯 Wiki',
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ],
  themeConfig: {
    nav: [
      { text: '剧情纪事', link: '/story/', desc: '六章剧情与故事时间线' },
      { text: '通讯名录', link: '/characters/', desc: 'Miko 与其他登场人物' },
      { text: '次元编年', link: '/history/', desc: '游戏运营与玩家社区沿革' },
      { text: '重制企划', link: '/remakes/', desc: '玩家重制版本与项目链接' },
    ],
    outline: { label: '本页目录' },
    returnToTopLabel: '回到顶部',
    skipToContentLabel: '跳到正文',
  },
})
