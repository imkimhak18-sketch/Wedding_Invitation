import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useBackgroundMusic(audio, feedback) {
  const playing = ref(false)
  let playRequest = 0
  let playbackAllowed = false

  function pauseMusic() {
    playbackAllowed = false
    playRequest++
    audio.value?.pause()
    playing.value = false
  }

  function syncPlayback() {
    const player = audio.value
    if (player && !player.paused && (!playbackAllowed || document.hidden)) {
      pauseMusic()
      return
    }
    playing.value = Boolean(player && !player.paused && !player.ended && !player.error)
  }

  function reportMusicError() {
    pauseMusic()
    feedback.value = 'musicError'
  }

  async function playMusic() {
    const player = audio.value
    if (!player || document.hidden) return

    const request = ++playRequest
    playbackAllowed = true
    feedback.value = ''
    try {
      const playback = player.play()
      syncPlayback()
      await playback
      if (request === playRequest) syncPlayback()
    } catch {
      if (request === playRequest && !document.hidden) reportMusicError()
    }
  }

  function toggleMusic() {
    if (audio.value?.paused) return playMusic()
    pauseMusic()
  }

  function onVisibilityChange() {
    if (document.hidden) pauseMusic()
    else syncPlayback()
  }

  function onPageHide() {
    pauseMusic()
    if (audio.value) audio.value.currentTime = 0
  }

  function onPageShow(event) {
    if (event.persisted) pauseMusic()
    else syncPlayback()
  }

  onMounted(() => {
    document.addEventListener('visibilitychange', onVisibilityChange)
    document.addEventListener('freeze', pauseMusic)
    window.addEventListener('pagehide', onPageHide)
    window.addEventListener('pageshow', onPageShow)
    window.addEventListener('beforeunload', pauseMusic)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('visibilitychange', onVisibilityChange)
    document.removeEventListener('freeze', pauseMusic)
    window.removeEventListener('pagehide', onPageHide)
    window.removeEventListener('pageshow', onPageShow)
    window.removeEventListener('beforeunload', pauseMusic)
    pauseMusic()
  })

  return { playing, playMusic, toggleMusic, syncPlayback, reportMusicError }
}
