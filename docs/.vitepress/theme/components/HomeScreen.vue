<script setup>
import { withBase } from 'vitepress'
import CitySkyline from './CitySkyline.vue'

const menuItems = [
  {
    index: '01',
    title: '剧情纪事',
    desc: '世界观时间线与全六章剧情梗概',
    href: '/story/',
  },
  {
    index: '02',
    title: '通讯名录',
    desc: 'Miko 与核心登场人物角色档案',
    href: '/characters/',
  },
  {
    index: '03',
    title: '次元编年',
    desc: '官方兴衰史与民间社区演化纪实',
    href: '/history/',
  },
  {
    index: '04',
    title: '重制企划',
    desc: '各民间重制版本详情与指路',
    href: '/remakes/',
  },
]
</script>

<template>
  <div class="home-screen">
    <div class="home-grid" aria-hidden="true"></div>
    <div class="home-halo" aria-hidden="true"></div>
    <CitySkyline />

    <a class="home-skip" href="#home-menu">跳到栏目</a>

    <main class="home-stage">
      <div class="home-panel">
        <header class="home-brand">
          <h1 class="home-title">
            <img
              src="/assets/wiki-title.webp"
              alt="异次元通讯 Wiki"
              width="1376"
              height="274"
            >
          </h1>

          <p class="home-status">
            <span class="home-status-dot" aria-hidden="true">●</span>
            <span class="home-status-en">SIGNAL CONNECTED</span>
            <span class="home-status-divider" aria-hidden="true">//</span>
            <span>异次元通讯非官方资料归档库</span>
          </p>
        </header>

        <nav id="home-menu" class="home-menu" aria-label="核心栏目">
          <a
            v-for="item in menuItems"
            :key="item.index"
            class="menu-item"
            :href="withBase(item.href)"
          >
            <span class="menu-index" aria-hidden="true">{{ item.index }}</span>
            <span class="menu-title">{{ item.title }}</span>
            <span class="menu-desc">{{ item.desc }}</span>
            <span class="menu-arrow" aria-hidden="true">&gt;</span>
          </a>
        </nav>
      </div>
    </main>

    <footer class="home-footer">
      <p>非官方民间资料站 · 原作归属广州睿果信息科技</p>
    </footer>
  </div>
</template>
