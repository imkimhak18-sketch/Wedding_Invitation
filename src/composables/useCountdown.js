import { computed, onMounted, onUnmounted, ref } from 'vue'

export function useCountdown(target) {
  const end = new Date(target).getTime()
  const now = ref(Date.now())
  let timer
  onMounted(() => { timer = setInterval(() => { now.value = Date.now() }, 1000) })
  onUnmounted(() => clearInterval(timer))
  return computed(() => {
    const seconds = Math.max(0, Math.floor((end - now.value) / 1000))
    return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
  })
}
