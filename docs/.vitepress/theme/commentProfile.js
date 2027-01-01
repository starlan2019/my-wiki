import { computed, reactive, ref } from 'vue'

const STORAGE_KEY = 'twikoo'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const commentProfile = reactive({ nick: '', mail: '', link: '' })
export const commentProfileStorageError = ref(false)
export const hasCommentProfile = computed(() => Boolean(
  commentProfile.nick.trim() || commentProfile.mail.trim() || commentProfile.link.trim()
))
export const isCommentProfileComplete = computed(() => EMAIL_PATTERN.test(commentProfile.mail.trim()))

export function readStoredProfile() {
  let stored = {}
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}')
    if (parsed && typeof parsed === 'object') stored = parsed
  } catch {}
  return stored
}

export function hydrateCommentProfile() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}')
    const source = stored && typeof stored === 'object' ? stored : {}
    commentProfile.nick = typeof source.nick === 'string' ? source.nick : ''
    commentProfile.mail = typeof source.mail === 'string' ? source.mail : ''
    commentProfile.link = typeof source.link === 'string' ? source.link : ''
    commentProfileStorageError.value = false
  } catch {
    commentProfileStorageError.value = true
  }
}

export function saveCommentProfile() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...readStoredProfile(),
      ...commentProfile,
    }))
    commentProfileStorageError.value = false
  } catch {
    commentProfileStorageError.value = true
  }
}

export function updateCommentProfile(field, value) {
  if (!Object.hasOwn(commentProfile, field)) return
  commentProfile[field] = value
  saveCommentProfile()
}

export function clearCommentProfile() {
  commentProfile.nick = ''
  commentProfile.mail = ''
  commentProfile.link = ''
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    commentProfileStorageError.value = false
  } catch {
    commentProfileStorageError.value = true
  }
}

export function getCommentProfileError() {
  if (!EMAIL_PATTERN.test(commentProfile.mail.trim())) return '请填写有效的邮箱地址。'
  return ''
}
