import { withBase } from 'vitepress'

export const TWIKOO_ENV_ID = 'https://twikoo-netlify-4yug.netlify.app/.netlify/functions/twikoo'

const TWIKOO_SCRIPT = '/vendor/twikoo-2.0.24.min.js'
let scriptPromise = null
let initChain = Promise.resolve()
let currentToken = 0

function loadTwikoo() {
  if (window.twikoo?.init) return Promise.resolve(window.twikoo)
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = withBase(TWIKOO_SCRIPT)
    script.async = true
    script.dataset.twikooClient = '2.0.24'
    script.addEventListener('load', () => {
      if (window.twikoo?.init) {
        resolve(window.twikoo)
      } else {
        script.remove()
        reject(new Error('Twikoo 脚本没有正确初始化。'))
      }
    }, { once: true })
    script.addEventListener('error', () => {
      script.remove()
      reject(new Error('Twikoo 脚本加载失败，请检查网络后重试。'))
    }, { once: true })
    document.head.appendChild(script)
  }).catch(error => {
    scriptPromise = null
    throw error
  })

  return scriptPromise
}

export function requestTwikoo(options) {
  const token = ++currentToken
  const task = initChain.catch(() => {}).then(async () => {
    if (token !== currentToken) return false
    const twikoo = await loadTwikoo()
    if (token !== currentToken) return false
    await twikoo.init({
      envId: TWIKOO_ENV_ID,
      el: options.el,
      path: options.path,
      lang: 'zh-CN',
    })
    return token === currentToken
  })
  initChain = task.catch(() => {})
  return { token, task }
}

export function isTwikooRequestCurrent(token) {
  return token === currentToken
}

export function cancelTwikooRequest(token) {
  if (token === currentToken) currentToken++
}
