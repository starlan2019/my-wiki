<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'

const tracks = [
  {
    id: 'silver-line',
    number: '01',
    title: 'All in a Silver Line（新版音乐）',
    src: '/assets/audio/bgm.ogg',
  },
  {
    id: 'button-sfx',
    number: '02',
    title: '按钮音效',
    src: '/assets/audio/button.ogg',
  },
  {
    id: 'outrageous-chill',
    number: '03',
    title: 'Outrageous Chill（旧版音乐）',
    src: '/assets/audio/oldBgm.ogg',
  },
]

const panel = ref(null)

function pauseOthers(event) {
  for (const audio of panel.value.querySelectorAll('audio')) {
    if (audio !== event.currentTarget && !audio.paused) audio.pause()
  }
}
</script>

<template>
  <div ref="panel" class="music-panel">
    <div class="track-list">
      <article v-for="track in tracks" :key="track.id" class="track-item">
        <div class="track-heading">
          <span class="track-index" aria-hidden="true">{{ track.number }}</span>
          <h2 class="track-title">{{ track.title }}</h2>
        </div>
        <audio
          class="track-audio"
          controls
          preload="metadata"
          :src="withBase(track.src)"
          :aria-label="`播放音频：${track.title}`"
          @play="pauseOthers"
        >
          <a :href="withBase(track.src)">打开音频文件</a>
        </audio>
      </article>
    </div>
  </div>
</template>

<style scoped>
.track-list {
  display: grid;
  gap: 16px;
}

.track-item {
  padding: 20px 24px 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
}

.track-heading {
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 16px;
}

.track-index {
  flex: none;
  color: var(--color-link);
  font: 500 14px/24px ui-monospace, 'Cascadia Mono', Consolas, monospace;
  letter-spacing: 0.04em;
}

.track-title {
  margin: 0;
  padding: 0;
  border: 0;
  color: var(--color-ink);
  font: 700 22px/1.5 var(--font-display);
  overflow-wrap: anywhere;
}

.track-audio {
  display: block;
  width: 100%;
  height: 44px;
  color-scheme: dark;
}

@media (max-width: 600px) {
  .track-item {
    padding: 16px;
  }

  .track-heading {
    gap: 12px;
    margin-bottom: 12px;
  }

  .track-title {
    font-size: 18px;
  }

  .track-audio {
    height: 40px;
  }
}
</style>
