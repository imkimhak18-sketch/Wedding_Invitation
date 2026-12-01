<script setup>
import { computed, ref } from 'vue'
import { ArrowUpRight, MapPin } from 'lucide-vue-next'
import { assetUrl } from '../gallery.js'
import { copy } from '../wedding.js'

const props = defineProps({
  details: { type: Object, required: true },
  lang: { type: Number, required: true },
  active: Boolean,
})

const previewFailed = ref(false)
const t = key => copy[key][props.lang]
const hasOriginal = computed(() => Boolean(props.details.originalMap && !previewFailed.value))
const directionsLabel = computed(() => `${t('directions')} — ${t('school')} (${t('newTab')})`)
</script>

<template>
  <section id="venue" class="section venue" aria-labelledby="venue-title">
    <div class="venue-card" data-reveal>
      <header class="venue-heading">
        <MapPin :size="24" aria-hidden="true" />
        <h2 id="venue-title">{{ t('venue') }}</h2>
        <p class="venue-translation" :lang="lang === 0 ? 'en' : 'km'">{{ copy.venue[1 - lang] }}</p>
        <h3>{{ t('school') }}</h3>
        <p>{{ t('province') }}</p>
        <p><time :datetime="details.reception">{{ t('when') }} · {{ details.receptionTime[lang] }}</time></p>
      </header>

      <iframe v-if="active && details.mapEmbed" class="venue-map" :src="details.mapEmbed"
        :title="`${t('weddingMap')} — ${t('school')}`" loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

      <a class="venue-map-preview"
        :href="details.map" target="_blank" rel="noopener noreferrer" :aria-label="directionsLabel">
        <img v-if="hasOriginal" :src="assetUrl(details.originalMap)" :alt="t('weddingMap')"
          loading="lazy" @error="previewFailed = true" />
        <template v-else>
          <img :src="assetUrl('images/location/venue-map-illustration.svg')" alt=""
            width="720" height="320" loading="lazy" />
          <span class="venue-preview-caption">{{ t('mapIllustration') }}</span>
        </template>
      </a>

      <a class="button filled venue-directions" :href="details.map"
        target="_blank" rel="noopener noreferrer" :aria-label="directionsLabel">
        {{ t('directions') }} <ArrowUpRight :size="18" aria-hidden="true" />
      </a>

      <div v-if="details.contacts.length" class="venue-contacts">
        <a v-for="phone in details.contacts" :key="phone" class="button filled" :href="'tel:' + phone">
          {{ t('call') }} {{ phone }}
        </a>
      </div>
    </div>
  </section>
</template>
