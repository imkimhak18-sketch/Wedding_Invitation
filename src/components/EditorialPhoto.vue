<script setup>
import { computed, ref, watch } from 'vue'
import { assetUrl } from '../gallery.js'
import Ornament from './Ornament.vue'

const props = defineProps({
  photo: Object,
  lang: { type: Number, default: 0 },
  priority: Boolean,
  decorative: Boolean,
  sizes: { type: String, default: '100vw' },
})
const failed = ref(false)
const mobileFailed = ref(false)
watch(() => props.photo?.path, () => { failed.value = false; mobileFailed.value = false })
const srcset = computed(() => props.photo?.responsive?.map(({ path, width }) => assetUrl(path) + ' ' + width + 'w').join(', '))
function recover(event) {
  if (props.photo.mobile && !mobileFailed.value && event.currentTarget.currentSrc.endsWith(assetUrl(props.photo.mobile))) {
    mobileFailed.value = true
    return
  }
  failed.value = true
}
</script>

<template>
  <div class="editorial-photo" :class="{ 'has-photo': photo?.available && !failed }"
    :style="{ '--focus': photo?.focus, '--mobile-focus': photo?.mobileFocus || photo?.focus }">
    <picture v-if="photo?.available && !failed">
      <source v-if="photo.mobile && !mobileFailed" media="(max-width: 640px)" :srcset="assetUrl(photo.mobile)" />
      <img :src="assetUrl(photo.path)" :srcset="srcset" :sizes="sizes" :alt="decorative ? '' : photo.alt[lang]"
        :width="photo.width" :height="photo.height" :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : undefined" decoding="async" @error="recover" />
    </picture>
    <div v-else class="photo-surrogate" aria-hidden="true">
      <div class="surrogate-arch"><Ornament /></div>
    </div>
  </div>
</template>
