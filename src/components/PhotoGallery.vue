<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-vue-next'
import { gallery } from '../gallery.js'
import { copy } from '../wedding.js'
import EditorialPhoto from './EditorialPhoto.vue'
import Ornament from './Ornament.vue'

const props = defineProps({ lang: Number })
const group = ref(0)
const grid = ref(null)
const dialog = ref(null)
const index = ref(0)
let touchStart
let motion
const entries = gallery.filter(photo => photo.available)
const visible = computed(() => entries.filter(photo => !group.value || group.value === photo.group))
const current = computed(() => visible.value[index.value])
const t = key => copy[key][props.lang]

watch(group, async () => {
  await nextTick()
  motion?.kill()
  if (grid.value && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    motion = gsap.fromTo(grid.value.children, { opacity: 0, y: 12 },
      { opacity: 1, y: 0, stagger: .075, duration: .65, clearProps: 'opacity,transform' })
  }
})

onUnmounted(() => motion?.kill())

function view(position) {
  index.value = position
  dialog.value.showModal()
}

function step(direction) {
  index.value = (index.value + direction + visible.value.length) % visible.value.length
}

function keys(event) {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || !visible.value.length) return
  event.preventDefault()
  step(event.key === 'ArrowLeft' ? -1 : 1)
}

function swipe(event) {
  if (!touchStart) return
  const finger = event.changedTouches[0]
  const x = finger.clientX - touchStart.clientX
  const y = finger.clientY - touchStart.clientY
  touchStart = undefined
  if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) step(x < 0 ? 1 : -1)
}
</script>

<template>
  <section id="gallery" class="section gallery-section">
    <div class="section-heading" data-reveal>
      <Ornament flourish />
      <h2>{{ t('gallery') }}</h2>
    </div>
    <div class="gallery-filters" role="group" :aria-label="t('gallery')">
      <button v-for="(label, position) in copy.categories" :key="position" type="button"
        :aria-pressed="group === position" @click="group = position">{{ label[lang] }}</button>
    </div>
    <div v-if="visible.length" ref="grid" class="gallery-grid">
      <button v-for="(photo, position) in visible" :key="photo.path" class="gallery-image" data-gallery-item
        type="button" :aria-label="photo.alt[lang]" @click="view(position)">
        <EditorialPhoto :photo="photo" :lang="lang" sizes="(max-width: 640px) 45vw, 31vw" />
        <ZoomIn aria-hidden="true" :size="20" />
      </button>
    </div>
    <div v-else class="gallery-empty" :data-group="group" role="status">
      <Ornament />
      <p>{{ t(group ? 'emptyCategory' : 'photosPending') }}</p>
    </div>
    <dialog ref="dialog" class="lightbox" :aria-label="t('gallery')" @keydown="keys" @click.self="dialog.close()">
      <button class="lightbox-close icon-button" type="button" :aria-label="t('close')" autofocus @click="dialog.close()"><X /></button>
      <div v-if="current" class="lightbox-content" @touchstart.passive="touchStart = $event.changedTouches[0]"
        @touchend.passive="swipe" @touchcancel="touchStart = undefined">
        <Transition name="photo-fade" mode="out-in">
          <EditorialPhoto :key="current.path" :photo="current" :lang="lang" priority />
        </Transition>
        <div class="lightbox-controls">
          <button type="button" class="icon-button" :disabled="visible.length < 2" :aria-label="t('previous')" @click="step(-1)"><ChevronLeft /></button>
          <span aria-live="polite">{{ index + 1 }} / {{ visible.length }}</span>
          <button type="button" class="icon-button" :disabled="visible.length < 2" :aria-label="t('next')" @click="step(1)"><ChevronRight /></button>
        </div>
      </div>
    </dialog>
  </section>
</template>
