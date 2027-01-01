<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import {
  clearCommentProfile,
  commentProfile,
  commentProfileStorageError,
  getCommentProfileError,
  hasCommentProfile,
  hydrateCommentProfile,
  saveCommentProfile,
  updateCommentProfile,
} from '../commentProfile.js'

const dialog = ref(null)
const validationMessage = ref('')
const openHint = ref('')
const errorMessage = computed(() => commentProfileStorageError.value || validationMessage.value)
const hints = {
  mail: '填写数字QQ邮箱（QQ号@qq.com）时，会自动显示对应的QQ头像。',
  link: '网址用于定位你的个人博客或主页，会显示在评论昵称旁，选填。',
}

function toggleHint(name) {
  openHint.value = openHint.value === name ? '' : name
}

function open() {
  hydrateCommentProfile()
  validationMessage.value = ''
  openHint.value = ''
  if (!dialog.value || dialog.value.open) return
  dialog.value.showModal()
  document.documentElement.style.overflow = 'hidden'
  nextTick(() => dialog.value?.querySelector('input')?.focus())
}

function close() {
  dialog.value?.close()
}

function onClosed() {
  document.documentElement.style.overflow = ''
  openHint.value = ''
}

function onDialogClick(event) {
  if (event.target === dialog.value) close()
}

function onInput(event) {
  updateCommentProfile(event.target.name, event.target.value)
  if (validationMessage.value) validationMessage.value = getCommentProfileError()
}

function submit() {
  const error = getCommentProfileError()
  if (error) {
    validationMessage.value = error
    const field = !commentProfile.nick.trim() ? 'nick' : 'mail'
    dialog.value?.querySelector(`input[name="${field}"]`)?.focus()
    return
  }
  for (const field of ['nick', 'mail', 'link']) {
    commentProfile[field] = commentProfile[field].trim()
  }
  saveCommentProfile()
  validationMessage.value = ''
  close()
}

function clear() {
  clearCommentProfile()
  validationMessage.value = ''
  nextTick(() => dialog.value?.querySelector('input[name="nick"]')?.focus())
}

onBeforeUnmount(() => {
  if (dialog.value?.open) dialog.value.close()
  document.documentElement.style.overflow = ''
})

defineExpose({ open })
</script>

<template>
  <dialog
    id="comment-profile-dialog"
    ref="dialog"
    class="comment-profile-dialog"
    aria-labelledby="comment-profile-title"
    @click="onDialogClick"
    @close="onClosed"
  >
    <form class="comment-profile-panel" novalidate @submit.prevent="submit">
      <div class="comment-profile-head">
        <p id="comment-profile-title" class="comment-profile-title">评论资料</p>
        <button
          type="button"
          class="comment-profile-dialog-close"
          aria-label="关闭评论资料设置"
          @click="close"
        >关闭</button>
      </div>
      <p class="comment-profile-note">保存在当前浏览器，评论时会自动填入。昵称留空将显示为匿名，邮箱必填，网址选填。</p>
      <div class="comment-profile-field">
        <span class="comment-profile-label"><label for="comment-profile-nick">昵称</label></span>
        <input
          id="comment-profile-nick"
          name="nick"
          type="text"
          autocomplete="nickname"
          placeholder="留空则显示匿名"
          :value="commentProfile.nick"
          @input="onInput"
        >
      </div>
      <div class="comment-profile-field">
        <span class="comment-profile-label">
          <label for="comment-profile-mail">邮箱</label>
          <button
            type="button"
            class="comment-profile-hint"
            :class="{ 'is-open': openHint === 'mail' }"
            :aria-expanded="openHint === 'mail'"
            aria-controls="comment-profile-mail-hint"
            aria-label="查看邮箱头像提示"
            :title="hints.mail"
            @click="toggleHint('mail')"
          >!</button>
        </span>
        <input
          id="comment-profile-mail"
          name="mail"
          type="email"
          autocomplete="email"
          placeholder="必填"
          :value="commentProfile.mail"
          @input="onInput"
        >
        <p
          v-if="openHint === 'mail'"
          id="comment-profile-mail-hint"
          class="comment-profile-hint-text"
          role="tooltip"
        >{{ hints.mail }}</p>
      </div>
      <div class="comment-profile-field">
        <span class="comment-profile-label">
          <label for="comment-profile-link">网址</label>
          <button
            type="button"
            class="comment-profile-hint"
            :class="{ 'is-open': openHint === 'link' }"
            :aria-expanded="openHint === 'link'"
            aria-controls="comment-profile-link-hint"
            aria-label="查看网址用途提示"
            :title="hints.link"
            @click="toggleHint('link')"
          >!</button>
        </span>
        <input
          id="comment-profile-link"
          name="link"
          type="text"
          inputmode="url"
          autocomplete="url"
          placeholder="选填"
          :value="commentProfile.link"
          @input="onInput"
        >
        <p
          v-if="openHint === 'link'"
          id="comment-profile-link-hint"
          class="comment-profile-hint-text"
          role="tooltip"
        >{{ hints.link }}</p>
      </div>
      <p v-if="errorMessage" class="comment-profile-error" role="alert">{{ errorMessage }}</p>
      <div class="comment-profile-actions">
        <button v-if="hasCommentProfile" type="button" class="comment-profile-clear" @click="clear">清空资料</button>
        <button type="submit" class="comment-profile-done">完成</button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
.comment-profile-dialog {
  width: min(360px, calc(100vw - 32px));
  max-width: none;
  max-height: calc(100dvh - 32px);
  margin: auto;
  padding: 0;
  overflow: auto;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-container);
  background: var(--color-canvas);
  color: var(--color-ink);
}

.comment-profile-dialog::backdrop {
  background: color-mix(in srgb, var(--color-canvas) 84%, transparent);
}

.comment-profile-panel {
  padding: 20px 24px 24px;
  animation: wiki-panel-in var(--duration) ease-out;
}

.comment-profile-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 8px;
}

.comment-profile-title {
  margin: 0;
  padding: 0;
  border: 0;
  font: 700 22px/1.4 var(--font-display);
}

.comment-profile-dialog-close {
  min-height: 30px;
  padding: 0 10px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-muted);
  font: 500 13px/1.5 var(--font-body);
  cursor: pointer;
  transition: color var(--duration), border-color var(--duration);
}

.comment-profile-dialog-close:is(:hover, :focus-visible) {
  color: var(--color-link);
  border-color: currentColor;
}

.comment-profile-note {
  margin: 0 0 16px;
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.7;
}

.comment-profile-field {
  position: relative;
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

.comment-profile-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.comment-profile-hint {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  background: transparent;
  color: var(--color-muted);
  font: 700 11px/1 var(--font-body);
  cursor: help;
  transition: color var(--duration), border-color var(--duration);
}

.comment-profile-hint:is(:hover, :focus-visible, .is-open) {
  color: var(--color-link);
  border-color: currentColor;
}

.comment-profile-hint-text {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 1;
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: 10px 12px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  font-size: 12px;
  line-height: 1.6;
  box-shadow: 0 8px 24px rgb(0 0 0 / 35%);
}

.comment-profile-field + .comment-profile-field {
  margin-top: 10px;
}

.comment-profile-field input {
  width: 100%;
  min-width: 0;
  height: 38px;
  padding: 0 10px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-ink);
  font: 400 14px/1.5 var(--font-body);
  outline: none;
  transition: border-color var(--duration);
}

.comment-profile-field input::placeholder {
  color: var(--color-muted);
  opacity: 0.7;
}

.comment-profile-field input:hover {
  border-color: var(--color-muted);
}

.comment-profile-field input:focus-visible {
  border-color: var(--color-link);
  outline: 1px solid var(--color-link);
  outline-offset: -1px;
}

.comment-profile-error {
  margin: 10px 0 0;
  color: #f56c6c;
  font-size: 12px;
  line-height: 1.5;
}

.comment-profile-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 20px;
}

.comment-profile-clear {
  margin-right: auto;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-muted);
  font: 500 13px/1.5 var(--font-body);
  cursor: pointer;
}

.comment-profile-clear:is(:hover, :focus-visible) {
  color: var(--color-link);
}

.comment-profile-done {
  min-height: 36px;
  padding: 0 18px;
  border: 1px solid var(--color-link);
  border-radius: var(--radius-control);
  background: var(--color-link);
  color: var(--color-canvas);
  font: 600 14px/1.5 var(--font-body);
  cursor: pointer;
  transition: background-color var(--duration);
}

.comment-profile-done:hover {
  background: color-mix(in srgb, var(--color-link) 82%, var(--color-ink));
}

@media (max-width: 480px) {
  .comment-profile-panel {
    padding: 18px 20px 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .comment-profile-panel {
    animation: none;
  }
}
</style>
