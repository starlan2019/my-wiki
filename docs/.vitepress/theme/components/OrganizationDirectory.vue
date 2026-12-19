<script setup>
import { computed, nextTick, ref } from 'vue'
import { organizations } from '../../data/organizations.js'
import organizationPortraits from '../../data/organizationPortraits.json'
import { useDetailBack } from '../detailBack.js'
import CharacterPortrait from './CharacterPortrait.vue'

const selected = ref(null)
const panel = ref(null)
const list = ref(null)
const selectedPortraits = computed(() => selected.value
  ? organizationPortraits[selected.value.id]?.images || []
  : [])
const selectedEasterEgg = computed(() => selected.value
  ? organizationPortraits[selected.value.id]?.easterEgg || ''
  : '')
let lastIndex = 0

function scrollToPanel() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  panel.value?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
}

async function openOrganization(organization, index) {
  lastIndex = index
  selected.value = organization
  await nextTick()
  scrollToPanel()
  panel.value?.querySelector('.profile-name')?.focus({ preventScroll: true })
}

async function closeOrganization() {
  selected.value = null
  await nextTick()
  scrollToPanel()
  list.value?.children[lastIndex]?.focus({ preventScroll: true })
}

useDetailBack(() => selected.value !== null, closeOrganization)
</script>

<template>
  <div ref="panel" class="organization-panel">
    <div v-if="!selected" ref="list" class="organization-list">
      <button
        v-for="(organization, index) in organizations"
        :key="organization.id"
        type="button"
        class="organization-card"
        @click="openOrganization(organization, index)"
      >
        <span class="card-role">{{ organization.role }}</span>
        <span class="card-heading">
          <span class="card-name">{{ organization.name }}</span>
          <span v-if="organization.alias" class="card-alias">{{ organization.alias }}</span>
        </span>
        <span v-if="organization.motto" class="card-motto">{{ organization.motto }}</span>
        <span class="card-foot">
          <span class="card-meta">{{ organization.summary }}</span>
          <span class="card-more">
            查看组织档案
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5" />
            </svg>
          </span>
        </span>
      </button>
    </div>

    <article v-else class="organization-detail" :aria-labelledby="`organization-title-${selected.id}`">
      <header class="profile-header" :class="{ 'has-portrait': selectedPortraits.length }">
        <div class="profile-intro">
          <span class="card-role">{{ selected.role }}</span>
          <h2 :id="`organization-title-${selected.id}`" class="profile-name" tabindex="-1">
            {{ selected.name }}
            <span v-if="selected.alias" class="profile-alias">{{ selected.alias }}</span>
          </h2>
          <blockquote v-if="selected.motto" class="profile-motto">{{ selected.motto }}</blockquote>
        </div>
        <CharacterPortrait
          v-if="selectedPortraits.length"
          :key="selected.id"
          :images="selectedPortraits"
          :easter-egg="selectedEasterEgg"
          class="profile-portrait"
        />
      </header>
      <h3 class="profile-heading">组织档案</h3>
      <dl class="profile-list">
        <div v-for="detail in selected.details" :key="detail.label" class="profile-row">
          <dt>{{ detail.label }}</dt>
          <dd>
            <template v-if="detail.text">
              <p class="profile-line">{{ detail.text }}</p>
            </template>
            <template v-else>
              <p v-for="(line, index) in detail.lines" :key="index" class="profile-line">
                <strong v-if="line.label">{{ line.label }}：</strong>{{ line.text }}
              </p>
            </template>
          </dd>
        </div>
      </dl>
    </article>
  </div>
</template>

<style scoped>
.organization-panel {
  scroll-margin-top: 96px;
}

.organization-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 288px), 1fr));
  gap: 16px;
  animation: wiki-panel-in var(--duration) ease-out;
}

.organization-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  padding: 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-container);
  background: var(--color-surface);
  color: var(--color-ink);
  text-align: left;
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.organization-card:is(:hover, :focus-visible) {
  border-color: var(--color-link);
}

.card-role {
  display: inline-block;
  padding: 0 8px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-tag);
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
}

.card-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
}

.card-name {
  font: 700 32px/1.2 var(--font-display);
}

.card-alias {
  color: var(--color-muted);
  font: 400 16px/1.5 var(--font-body);
}

.card-motto {
  margin-top: 8px;
  font: 400 16px/1.8 var(--font-display);
}

.card-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  width: 100%;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--color-line);
}

.card-meta {
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
}

.card-more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-link);
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
  white-space: nowrap;
}

.card-more svg {
  transition: transform var(--duration);
}

.organization-card:is(:hover, :focus-visible) .card-more svg {
  transform: translateX(4px);
}

.organization-detail {
  animation: wiki-panel-in var(--duration) ease-out;
}

.profile-header {
  margin: 32px 0;
}

.profile-header.has-portrait {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  column-gap: 24px;
  align-items: start;
}

.profile-intro {
  min-width: 0;
}

.profile-portrait {
  width: 100%;
  align-self: start;
}

.profile-name {
  margin: 8px 0 0;
  padding: 0;
  border: 0;
  font: 700 48px/1.2 var(--font-display);
}

.profile-alias {
  margin-left: 16px;
  color: var(--color-muted);
  font: 400 16px/1.5 var(--font-body);
  font-weight: 400;
}

.profile-motto {
  margin: 24px 0 0;
  color: var(--color-ink);
  font: 400 20px/1.8 var(--font-display);
}

.profile-heading {
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  font-size: 24px;
}

.profile-list {
  margin: 0;
  border-top: 1px solid var(--color-line);
}

.profile-row {
  display: grid;
  grid-template-columns: 152px minmax(0, 1fr);
  gap: 24px;
  padding: 24px 0;
  border-bottom: 1px solid var(--color-line);
}

.profile-row dt {
  color: var(--color-muted);
  font-size: 14px;
  line-height: 32px;
}

.profile-row dd {
  margin: 0;
}

.profile-line {
  margin: 0;
}

.profile-line + .profile-line {
  margin-top: 8px;
}

.profile-line strong {
  font-weight: 600;
}

@media (max-width: 720px) {
  .profile-header.has-portrait {
    grid-template-columns: 1fr;
    row-gap: 16px;
  }

  .profile-header.has-portrait .profile-portrait {
    order: -1;
    justify-self: end;
    width: min(240px, 64vw);
  }
}

@media (max-width: 600px) {
  .organization-card {
    padding: 16px;
  }

  .profile-name {
    font-size: 32px;
  }

  .profile-motto {
    font-size: 16px;
  }

  .profile-row {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 16px 0;
  }

  .profile-row dt {
    line-height: 24px;
  }
}
</style>
