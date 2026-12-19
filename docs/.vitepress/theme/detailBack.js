import { onBeforeUnmount, shallowRef, watch } from 'vue'

export const activeDetailBack = shallowRef(null)

export function useDetailBack(isOpen, close) {
  const owner = Symbol('detail-back')

  function unregister() {
    if (activeDetailBack.value?.owner === owner) activeDetailBack.value = null
  }

  watch(isOpen, (open) => {
    if (open) {
      activeDetailBack.value = { owner, close }
    } else {
      unregister()
    }
  }, { immediate: true, flush: 'sync' })

  onBeforeUnmount(unregister)
}
