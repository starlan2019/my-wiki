<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({
  images: { type: Array, required: true },
  easterEgg: { type: String, default: '' },
})

const EASTER_EGG_CHANCE = 0.05
const isEasterEgg = Boolean(props.easterEgg) && Math.random() < EASTER_EGG_CHANCE
const portrait = ref(isEasterEgg
  ? props.easterEgg
  : props.images[Math.floor(Math.random() * props.images.length)])
const celebrating = ref(false)
const confetti = isEasterEgg ? createConfetti() : []
let bag = []
let timer
let nextEntry = null

function createConfetti() {
  const colors = ['#f6d365', '#ffc4d6', '#8bd3ff', '#c6f1d6', '#f3f1eb']
  return Array.from({ length: 30 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 30 + (Math.random() - 0.5) * 0.3
    const distance = 80 + Math.random() * 100
    const round = index % 4 === 0
    const size = round ? 8 : 5 + Math.random() * 4
    return {
      '--tx': `${Math.cos(angle) * distance}px`,
      '--ty': `${Math.sin(angle) * distance - 20}px`,
      '--spin': `${Math.round((Math.random() - 0.5) * 720)}deg`,
      '--delay': `${Math.round(Math.random() * 160)}ms`,
      '--duration': `${Math.round(900 + Math.random() * 600)}ms`,
      '--color': colors[index % colors.length],
      '--width': `${size}px`,
      '--height': `${round ? size : size * 1.7}px`,
      '--radius': round ? '50%' : '1px',
    }
  })
}

function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function pickNext() {
  if (!bag.length) bag = shuffle(props.images.filter(src => src !== portrait.value))
  return bag.shift()
}

function canRotate() {
  return !isEasterEgg
    && props.images.length > 1
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function prepareNext() {
  if (!canRotate() || nextEntry) return
  const src = pickNext()
  const image = new Image()
  const entry = { src, image }
  nextEntry = entry
  image.onerror = () => {
    if (nextEntry === entry) nextEntry = null
  }
  image.src = withBase(src)
}

function advance() {
  if (document.hidden || !canRotate()) return
  if (!nextEntry) prepareNext()
  if (!nextEntry) return
  const next = nextEntry
  nextEntry = null
  portrait.value = next.src
  prepareNext()
}

function stopTimer() {
  if (timer) window.clearInterval(timer)
  timer = undefined
}

function getSwitchInterval(count) {
  if (count === 2) return 12000
  if (count <= 5) return 10000
  if (count <= 10) return 8000
  return 4000
}

function startTimer() {
  stopTimer()
  if (!canRotate()) return
  prepareNext()
  timer = window.setInterval(advance, getSwitchInterval(props.images.length))
}

function onPortraitLoad() {
  if (isEasterEgg && portrait.value === props.easterEgg) celebrating.value = true
}

function onVisibilityChange() {
  if (document.hidden) stopTimer()
  else startTimer()
}

onMounted(() => {
  startTimer()
  document.addEventListener('visibilitychange', onVisibilityChange)
})

onBeforeUnmount(() => {
  stopTimer()
  document.removeEventListener('visibilitychange', onVisibilityChange)
  if (nextEntry) nextEntry.image.onerror = null
  nextEntry = null
})
</script>

<template>
  <div class="character-portrait" aria-hidden="true">
    <Transition name="portrait-swap" appear>
      <img
        :key="portrait"
        :src="withBase(portrait)"
        class="portrait-image"
        width="440"
        height="550"
        alt=""
        decoding="async"
        draggable="false"
        @load="onPortraitLoad"
      >
    </Transition>
    <span v-if="celebrating" class="confetti-layer" aria-hidden="true">
      <span
        v-for="(piece, index) in confetti"
        :key="index"
        class="confetti-piece"
        :style="piece"
      />
    </span>
  </div>
</template>

<style scoped>
.character-portrait {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: visible;
  pointer-events: none;
  user-select: none;
}

.portrait-image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.portrait-swap-enter-active {
  transition: opacity 420ms ease-out, transform 420ms ease-out;
}

.portrait-swap-leave-active {
  transition: opacity 240ms ease-in;
}

.portrait-swap-enter-from {
  opacity: 0;
  transform: scale(0.98);
}

.portrait-swap-leave-to {
  opacity: 0;
}

.confetti-layer {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.confetti-piece {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--width);
  height: var(--height);
  border-radius: var(--radius);
  background: var(--color);
  opacity: 0;
  animation: confetti-burst var(--duration) cubic-bezier(0.18, 0.78, 0.3, 1) var(--delay) both;
}

@keyframes confetti-burst {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.45) rotate(0deg);
  }

  14%,
  76% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty) + 24px)) rotate(var(--spin)) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .portrait-swap-enter-active,
  .portrait-swap-leave-active {
    transition: none;
  }
}
</style>
