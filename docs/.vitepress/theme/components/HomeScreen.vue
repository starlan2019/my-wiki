<script setup>
import { ref } from 'vue'
import { useData, withBase } from 'vitepress'
import CommentProfileDialog from './CommentProfileDialog.vue'

const { theme } = useData()
const profileDialog = ref(null)

function openProfile() {
  profileDialog.value?.open()
}
</script>

<template>
  <div class="home-screen">
    <a class="home-skip" href="#home-menu">跳到目录</a>
    <main>
      <header class="home-brand">
        <div class="home-brand-copy">
          <h1>异次元通讯 <em>Wiki</em></h1>
          <p>非官方游戏资料站</p>
        </div>
        <div class="home-brand-tools">
          <button
            type="button"
            class="comment-profile-trigger"
            aria-haspopup="dialog"
            aria-controls="comment-profile-dialog"
            title="设置评论时使用的昵称、邮箱和网址"
            @click="openProfile"
          >评论资料</button>
          <svg class="home-mark" viewBox="0 0 128 96" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <g transform="rotate(8 83 35)">
              <path d="M56 16h53q8 0 8 8v25q0 8-8 8h-3v11L91 57H56q-8 0-8-8V24q0-8 8-8Z" />
              <path d="M65 31h35M65 41h23" />
            </g>
            <g transform="rotate(-7 43 60)">
              <path fill="var(--color-canvas)" d="M19 36h49q9 0 9 9v23q0 9-9 9H38L22 89V77h-3q-9 0-9-9V45q0-9 9-9Z" />
              <path stroke-width="5" d="M31 56h.1M43 56h.1M55 56h.1" />
            </g>
            <path d="m13 21 8 6m3-16 5 10m10-15-1 11" />
          </svg>
        </div>
      </header>

      <CommentProfileDialog ref="profileDialog" />

      <section class="home-notice" aria-labelledby="notice-title" tabindex="0">
        <h2 id="notice-title">【异次元通讯 Wiki 项目简介】</h2>
        <div class="notice-body">
          <h3>一、 站点性质</h3>
          <p>本站点为《异次元通讯》全系列作品的民间非营利性数字化资料库，致力于系统整理游戏自2016年上线至今的相关历史文献、设定考据与衍生社区发展轨迹，为研究者与玩家提供客观、完整的信息检索服务。</p>

          <h3>二、 收录范围与架构</h3>
          <ol>
            <li>作品纪事：收录第一季（馆系列·1-3章）与第二季（院系列·4-6章）的基础世界观设定、时间线年表及全章节剧情梗概。</li>
            <li>人物档案：归档核心登场角色的背景资料、性格特征、关键事件关联与行为逻辑考证。</li>
            <li>历史文献：如实记录游戏自2016年上线、2018年版号调整导致官方停更，到后续衍生企划停滞的完整商业历程。</li>
          </ol>

          <h3>三、 版权与中立性声明</h3>
          <ol>
            <li>著作权说明：《异次元通讯》原作的全部文本、世界观、美术及视听资产之知识产权均归原开发商广州睿果信息科技有限公司（含原次元社团队）所有。</li>
            <li>社区立场：本站严格遵循中立客观原则，仅收录公开可查证的客观事实与开发动态，不介入任何社群间的内部争议。</li>
            <li>勘误协作：由于部分早期文本存在历史缺失或版本错漏，欢迎社区共同参与校订与补充。</li>
            <li>改进建议：如果您在查阅资料时遇到不便，或对栏目分类、页面排版有更好的想法，欢迎提出建议。也欢迎告诉我们，您希望本站今后收录哪些内容。</li>
          </ol>
          <p class="notice-signature">—— 异次元通讯 Wiki</p>
        </div>
      </section>

      <nav id="home-menu" class="home-menu" aria-label="资料目录">
        <a v-for="(item, i) in theme.nav" :key="item.link" :href="withBase(item.link)">
          <span class="menu-index" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="menu-title">{{ item.text }}</span>
          <span class="menu-desc">{{ item.desc }}</span>
          <svg class="menu-arrow" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17m-7-7 7 7-7 7" stroke="currentColor" stroke-width="1.5" fill="none" />
          </svg>
        </a>
      </nav>
    </main>
    <footer class="home-footer">
      <img
        class="home-logo"
        :src="withBase('/assets/brand/logo.webp')"
        alt="异次元通讯 Logo"
        width="1600"
        height="452"
        loading="lazy"
        decoding="async"
      >
      <p class="home-credit">原作归属广州睿果信息科技</p>
    </footer>
  </div>
</template>
