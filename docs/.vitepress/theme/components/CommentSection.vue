<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import CommentProfileDialog from './CommentProfileDialog.vue'
import {
  commentProfile,
  hydrateCommentProfile,
  isCommentProfileComplete,
} from '../commentProfile.js'
import {
  cancelTwikooRequest,
  isTwikooRequestCurrent,
  requestTwikoo,
} from '../twikooClient.js'

const props = defineProps({
  pagePath: {
    type: String,
    required: true,
  },
})

const container = ref(null)
const profileDialog = ref(null)
const status = ref('loading')
const errorMessage = ref('')
const profileReady = isCommentProfileComplete
let activeToken = null
let localRun = 0

function openProfileDialog() {
  profileDialog.value?.open()
}

function syncTwikooMeta() {
  const root = container.value?.querySelector('.twikoo')
  if (!root) return
  for (const field of ['nick', 'mail', 'link']) {
    const input = root.querySelector(`input[name="${field}"]`)
    if (!input) continue
    const value = field === 'nick'
      ? commentProfile.nick.trim() || '匿名'
      : commentProfile[field].trim()
    if (input.value === value) continue
    input.value = value
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new Event('change', { bubbles: true }))
  }
}

function guardCommentInteraction(event) {
  if (profileReady.value) return
  if (event.type === 'pointerdown' && event.button !== 0) return
  const target = event.target
  if (!(target instanceof Element) || !target.closest('.tk-submit')) return
  event.preventDefault()
  event.stopPropagation()
  openProfileDialog()
}

async function mountComments() {
  const run = ++localRun
  if (activeToken !== null) cancelTwikooRequest(activeToken)
  hydrateCommentProfile()
  status.value = 'loading'
  errorMessage.value = ''

  const request = requestTwikoo({
    el: container.value,
    path: props.pagePath,
  })
  activeToken = request.token

  try {
    const current = await request.task
    if (run !== localRun) return
    if (current) {
      status.value = 'ready'
      await nextTick()
      syncTwikooMeta()
    }
  } catch (error) {
    if (run !== localRun || !isTwikooRequestCurrent(request.token)) return
    status.value = 'error'
    errorMessage.value = error instanceof Error ? error.message : String(error)
  }
}

onMounted(mountComments)
watch(() => props.pagePath, mountComments)
watch(commentProfile, () => {
  if (status.value === 'ready') syncTwikooMeta()
}, { deep: true })

onBeforeUnmount(() => {
  localRun++
  if (activeToken !== null) cancelTwikooRequest(activeToken)
  activeToken = null
})
</script>

<template>
  <section class="comment-section" aria-labelledby="comment-section-title">
    <div class="comment-section-head">
      <h2 id="comment-section-title" class="comment-section-title">评论</h2>
      <p class="comment-identity" aria-live="polite">
        <template v-if="profileReady">
          当前评论身份：<strong>{{ commentProfile.nick.trim() || '匿名' }}</strong>
          <button type="button" class="comment-profile-edit" @click="openProfileDialog">修改资料</button>
        </template>
        <template v-else>
          参与评论前请先填写资料。
          <button type="button" class="comment-profile-edit" @click="openProfileDialog">填写评论资料</button>
        </template>
      </p>
    </div>
    <p v-if="status === 'loading'" class="comment-status" role="status">评论加载中…</p>
    <p v-else-if="status === 'error'" class="comment-status comment-status--error" role="alert">
      {{ errorMessage }}
      <button type="button" class="comment-retry" @click="mountComments">重试</button>
    </p>
    <div
      ref="container"
      class="twikoo-container"
      @pointerdown.capture="guardCommentInteraction"
      @click.capture="guardCommentInteraction"
    ></div>
    <CommentProfileDialog ref="profileDialog" />
  </section>
</template>

<style scoped>
.comment-section {
  margin-top: 72px;
  padding-top: 32px;
  border-top: 1px solid var(--color-line);
  scroll-margin-top: 96px;
}

.comment-section-title {
  margin: 0;
  padding: 0;
  border: 0;
  font: 700 24px/1.4 var(--font-display);
}

.comment-section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 24px;
  margin-bottom: 24px;
}

.comment-identity {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  margin: 0;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 24px;
}

.comment-identity strong {
  color: var(--color-ink);
  font-weight: 600;
}

.comment-profile-edit {
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-link);
  font: inherit;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.comment-profile-edit:is(:hover, :focus-visible) {
  color: var(--color-ink);
}

.comment-status {
  margin: 0 0 16px;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.8;
}

.comment-status--error {
  color: var(--color-ink);
}

.comment-retry {
  margin-left: 8px;
  padding: 0 8px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-link);
  font: inherit;
  cursor: pointer;
}

.comment-retry:is(:hover, :focus-visible) {
  border-color: currentColor;
}

.twikoo-container {
  min-height: 96px;
}

.comment-section :deep(.twikoo) {
  color: var(--color-ink);
  font-family: var(--font-body);
}

.comment-section :deep(.twikoo .tk-comments-title) {
  font-family: var(--font-display);
}

.comment-section :deep(.twikoo .tk-meta-input) {
  display: none;
}

.comment-section :deep(.twikoo .tk-tag-green) {
  color: var(--color-link);
  border-color: color-mix(in srgb, var(--color-link) 50%, transparent);
  background-color: color-mix(in srgb, var(--color-link) 12%, transparent);
}

.comment-section :deep(.twikoo .tk-input__inner) {
  border-color: var(--color-line);
  background-color: var(--color-surface);
  color: var(--color-ink);
}

.comment-section :deep(.twikoo .tk-input__inner:hover),
.comment-section :deep(.twikoo .tk-input__inner:focus) {
  border-color: var(--color-link);
}

.comment-section :deep(.twikoo .tk-input__inner::placeholder) {
  color: var(--color-muted);
}

.comment-section :deep(.twikoo .tk-button--primary) {
  border-color: var(--color-link);
  background: var(--color-link);
  color: var(--color-canvas);
}

.comment-section :deep(.twikoo .tk-button--primary:not(.is-disabled):is(:hover, :focus)) {
  border-color: var(--color-link);
  background: color-mix(in srgb, var(--color-link) 82%, var(--color-ink));
  color: var(--color-canvas);
}

.comment-section :deep(.twikoo .OwO .OwO-body) {
  border-color: var(--color-line);
  background-color: var(--color-surface);
  color: var(--color-ink);
}

@media (max-width: 600px) {
  .comment-section {
    margin-top: 56px;
    padding-top: 24px;
  }
}
</style>
