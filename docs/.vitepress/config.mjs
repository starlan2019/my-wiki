import { defineConfig } from 'vitepress'

const extraSidebar = [
  {
    text: '番外',
    items: [
      { text: '番外一：你要来我家吃蛋糕吗', link: '/story/extra-1/' },
      { text: '番外二：令人羞耻的游戏惩罚', link: '/story/extra-2/' },
    ],
  },
]

export default defineConfig({
  lang: 'zh-CN',
  title: '异次元通讯 Wiki',
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ],
  themeConfig: {
    nav: [
      { text: '剧情纪事', link: '/story/', activeMatch: '^/story/', desc: '六章剧情与故事时间线' },
      { text: '通讯名录', link: '/characters/', desc: 'Miko 与其他登场人物' },
      { text: '次元编年', link: '/history/', desc: '游戏运营与玩家社区沿革' },
      { text: '重制企划', link: '/remakes/', desc: '玩家重制版本与项目链接' },
      { text: '社区衍生', link: '/community/', desc: '玩家社群与同人作品档案' },
      { text: 'IP衍生', link: '/ip/', desc: '官方衍生作品与跨媒介企划' },
    ],
    sidebar: {
      '/story/extra-1/': extraSidebar,
      '/story/extra-2/': extraSidebar,
      '/community/': [
        { text: '社区衍生', link: '/community/' },
      ],
      '/ip/': [
        { text: 'IP衍生', link: '/ip/' },
      ],
      '/story/': [
        {
          text: '第一季 · 馆系列',
          items: [
            { text: '第一章：路人美术馆之旅', link: '/story/chapter-1/' },
            { text: '第二章：死亡图书馆事件', link: '/story/chapter-2/' },
            { text: '第三章：潜行博物馆暗域', link: '/story/chapter-3/' },
          ],
        },
        {
          text: '第二季 · 院系列',
          items: [
            { text: '第四章：学校传说异闻录', link: '/story/chapter-4/' },
            { text: '第五章：剧院惊魂事件簿', link: '/story/chapter-5/' },
            { text: '第六章：医院迷离旧世纪', link: '/story/chapter-6/' },
          ],
        },
      ],
    },
    sidebarMenuLabel: '章节目录',
    docFooter: { prev: '上一章', next: '下一章' },
    outline: { label: '本页目录' },
    returnToTopLabel: '回到顶部',
    skipToContentLabel: '跳到正文',
  },
})
