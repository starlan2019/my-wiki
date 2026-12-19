<script setup>
const baseline = 220

const frontTowers = [
  [0, 32, 116],
  [40, 32, 76],
  [80, 24, 128],
  [112, 40, 56],
  [160, 32, 104],
  [200, 48, 36],
  [256, 32, 84],
  [296, 24, 120],
  [328, 48, 64],
  [384, 32, 108],
  [424, 40, 140],
  [472, 32, 124],
  [512, 56, 152],
  [576, 32, 168],
  [616, 48, 146],
  [672, 32, 172],
  [712, 56, 158],
  [776, 32, 178],
  [816, 48, 150],
  [872, 32, 166],
  [912, 40, 136],
  [960, 40, 104],
  [1008, 32, 124],
  [1048, 48, 72],
  [1104, 32, 44],
  [1144, 40, 88],
  [1192, 24, 124],
  [1224, 48, 48],
  [1280, 32, 88],
  [1320, 32, 120],
  [1360, 48, 64],
  [1416, 24, 104],
]

const backTowers = [
  [16, 40, 150],
  [64, 24, 170],
  [136, 32, 140],
  [184, 24, 158],
  [272, 40, 152],
  [360, 32, 164],
  [448, 32, 160],
  [544, 40, 174],
  [584, 24, 154],
  [704, 40, 164],
  [752, 32, 170],
  [848, 24, 158],
  [900, 32, 168],
  [1000, 32, 148],
  [1072, 40, 134],
  [1168, 24, 150],
  [1216, 32, 130],
  [1296, 40, 154],
  [1384, 32, 138],
]

const antennas = [
  'M132 56V32',
  'M224 36V16',
  'M1120 44V18',
  'M1248 48V28',
  'M1384 64V42',
]

function towerPath([x, width, top]) {
  return `M${x} ${baseline}V${top}H${x + width}V${baseline}`
}
</script>

<template>
  <div class="home-skyline" aria-hidden="true">
    <svg
      class="skyline-svg"
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="skyline-stroke"
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" class="skyline-stop skyline-stop--edge" />
          <stop offset="0.16" class="skyline-stop skyline-stop--cyan" />
          <stop offset="0.42" class="skyline-stop skyline-stop--silver" />
          <stop offset="0.58" class="skyline-stop skyline-stop--silver" />
          <stop offset="0.84" class="skyline-stop skyline-stop--cyan" />
          <stop offset="1" class="skyline-stop skyline-stop--edge" />
        </linearGradient>
      </defs>

      <g class="skyline-back">
        <path
          v-for="(tower, index) in backTowers"
          :key="`back-${index}`"
          :d="towerPath(tower)"
        />
      </g>

      <g class="skyline-front">
        <path
          v-for="(tower, index) in frontTowers"
          :key="`front-${index}`"
          :d="towerPath(tower)"
        />
        <path
          v-for="(antenna, index) in antennas"
          :key="`antenna-${index}`"
          :d="antenna"
        />
      </g>

      <path class="skyline-ground" d="M0 220H1440" />
    </svg>
  </div>
</template>
