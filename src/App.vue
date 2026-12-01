<script setup>
import { computed, onMounted, onUnmounted, ref, watch, watchEffect } from 'vue'
import { ArrowDown, CalendarDays, Music2, Pause, Share2, X } from 'lucide-vue-next'
import { assetUrl, assets, photos } from './gallery.js'
import { copy, wedding } from './wedding.js'
import { useBackgroundMusic } from './composables/useBackgroundMusic.js'
import { useCinematics } from './composables/useCinematics.js'
import { useCountdown } from './composables/useCountdown.js'
import EditorialPhoto from './components/EditorialPhoto.vue'
import Ornament from './components/Ornament.vue'
import PhotoGallery from './components/PhotoGallery.vue'
import VenueMapSection from './components/VenueMapSection.vue'

const root = ref(null)
const topbar = ref(null)
const cover = ref(null)
const audio = ref(null)
const shareDialog = ref(null)
const opened = ref(false)
const opening = ref(false)
const khmer = ref(true)
const lang = computed(() => khmer.value ? 0 : 1)
const feedback = ref('')
const { playing, playMusic, toggleMusic, syncPlayback, reportMusicError } = useBackgroundMusic(audio, feedback)
const songFiles = import.meta.glob('./music/beautiful-in-white-shane-filan.mp3', {
  eager: true, import: 'default', query: '?url',
})
const musicSource = songFiles['./music/beautiful-in-white-shane-filan.mp3']
  || (assets.music ? assetUrl(assets.music) : '')
const invitationUrl = new URL(window.location.href)
invitationUrl.hash = ''
const guest = invitationUrl.searchParams.get('guest')?.trim().slice(0, 100)
const showTelegramCover = invitationUrl.searchParams.get('telegramFix') !== '0'
invitationUrl.searchParams.delete('telegramFix')
invitationUrl.searchParams.delete('guest')
const pageUrl = invitationUrl.href
const t = key => copy[key][lang.value]
const names = computed(() => ['groom', 'bride'].map(key => khmer.value && wedding.nameKhmer[key] || wedding[key]))
const open = useCinematics(root, cover, opened, opening)
const remaining = useCountdown(wedding.reception)
const locale = computed(() => khmer.value ? 'km-KH-u-nu-khmr' : 'en-GB')
const number = computed(() => new Intl.NumberFormat(locale.value, { minimumIntegerDigits: 2, useGrouping: false }))
const date = computed(() => new Intl.DateTimeFormat(locale.value, {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: wedding.timezone,
}))
const clock = computed(() => new Intl.DateTimeFormat(locale.value, {
  hour: 'numeric', minute: '2-digit', hour12: true, timeZone: wedding.timezone,
}))
const eventDate = (day, time) => `${day}T${time}:00+07:00`
const nav = [['formal', 'invitation'], ['schedule', 'schedule'], ['gallery', 'gallery'], ['venue', 'venue']]
watchEffect(() => { document.documentElement.lang = khmer.value ? 'km' : 'en' })

let topbarObserver
function updateTopbarHeight() {
  document.documentElement.style.setProperty('--topbar-height', `${topbar.value.offsetHeight}px`)
}

watch(opened, updateTopbarHeight, { flush: 'post' })
onMounted(() => {
  updateTopbarHeight()
  if (typeof ResizeObserver !== 'undefined') {
    topbarObserver = new ResizeObserver(updateTopbarHeight)
    topbarObserver.observe(topbar.value, { box: 'border-box' })
  }
})

onUnmounted(() => {
  topbarObserver?.disconnect()
  document.documentElement.style.removeProperty('--topbar-height')
})

async function share() {
  feedback.value = ''
  try {
    if (navigator.share) {
      await navigator.share({ title: wedding.groom + ' & ' + wedding.bride, url: pageUrl })
      return
    }
  } catch (error) {
    if (error.name === 'AbortError') return
  }
  try {
    await navigator.clipboard.writeText(pageUrl)
    feedback.value = 'copied'
  } catch {
    shareDialog.value.showModal()
  }
}

function openInvitation(skip = false) {
  if (!opened.value && !opening.value && audio.value) {
    // Start playback during the tap, before the opening animation finishes.
    void playMusic()
  }
  return open(skip)
}

</script>

<template>
  <div ref="root" class="wedding" :class="{ 'is-khmer': khmer }">
    <div v-if="showTelegramCover" class="telegram-top-cover" aria-hidden="true"></div>
    <header ref="topbar" class="topbar" :class="{ 'on-cover': !opened }">
      <a v-if="opened" class="brand" href="#hero" aria-label="Kimhong & Seavmey">K <i>&amp;</i> S</a>
      <span v-else class="brand" aria-hidden="true">K <i>&amp;</i> S</span>
      <nav v-if="opened" :aria-label="t('menu')">
        <a v-for="[id, key] in nav" :key="id" :href="'#' + id">{{ t(key) }}</a>
      </nav>
      <div class="controls">
        <button v-if="opened && musicSource" class="icon-button" type="button" :aria-label="t(playing ? 'pause' : 'play')"
          :aria-pressed="playing" @click="toggleMusic"><Pause v-if="playing" :size="17" /><Music2 v-else :size="17" /></button>
        <button v-if="opened" class="icon-button" type="button" :aria-label="t('share')" @click="share"><Share2 :size="17" /></button>
        <button class="language" type="button" :aria-label="khmer ? 'Switch to English' : 'ប្ដូរទៅភាសាខ្មែរ'" @click="khmer = !khmer">
          <span :class="{ selected: khmer }" lang="km">ខ្មែរ</span><span aria-hidden="true">/</span><span :class="{ selected: !khmer }" lang="en">EN</span>
        </button>
      </div>
    </header>

    <div v-if="!opened" ref="cover" class="cover" @click="openInvitation()">
      <div class="door door-left" aria-hidden="true"></div>
      <div class="door door-right" aria-hidden="true"></div>
      <div class="cover-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="cover-content">
        <div class="crest-frame">
          <img v-if="assets.crest" :src="assetUrl(assets.crest)" :alt="t('title')" />
          <img v-else :src="assetUrl('images/logo/wedding-monogram.svg')" alt="" />
        </div>
        <p class="ceremonial gold">{{ t('title') }}</p>
        <h1 class="display names"><span>{{ names[0] }}</span><i>&amp;</i><span>{{ names[1] }}</span></h1>
        <Ornament flourish />
        <p class="date-line">{{ t('when') }}</p>
        <p v-if="guest" class="guest-name">{{ t('guest') }} <bdi>{{ guest }}</bdi></p>
        <button class="button outline" type="button" :disabled="opening" @click.stop="openInvitation()">{{ t('open') }}</button>
        <button class="skip-opening" type="button" @click.stop="openInvitation(true)">{{ t('skip') }}</button>
      </div>
    </div>

    <main :inert="!opened" :aria-hidden="!opened || undefined" :class="{ 'behind-cover': !opened }">
      <section id="hero" class="hero" tabindex="-1">
        <EditorialPhoto class="hero-art" :photo="photos.hero" :lang="lang" priority />
        <div class="hero-content">
          <img v-if="assets.crest" class="hero-crest" :src="assetUrl(assets.crest)" :alt="t('title')" />
          <Ornament v-else flourish />
          <p class="ceremonial gold">{{ t('title') }}</p>
          <h1 class="display names"><span>{{ names[0] }}</span><i>&amp;</i><span>{{ names[1] }}</span></h1>
          <p class="date-line">{{ t('when') }}</p>
          <a class="scroll-link" href="#formal" :aria-label="t('scroll')"><ArrowDown :size="20" /></a>
        </div>
      </section>

      <section id="formal" class="section formal">
        <div class="formal-frame" aria-hidden="true"></div>
        <div class="formal-content" data-reveal>
          <Ornament />
          <h2>{{ t('invitation') }}</h2>
          <p>{{ t('invite') }}</p>
          <p class="display formal-names">{{ names[0] }} <i>&amp;</i> {{ names[1] }}</p>
          <p class="date-line">{{ t('days') }}</p>
          <Ornament flourish />
        </div>
        <EditorialPhoto v-if="photos.formal.available" class="formal-photo" :photo="photos.formal" :lang="lang" sizes="(max-width: 420px) calc(100vw - 3.8rem), (max-width: 799px) 22.5rem, min(44vw - 1.5rem, 30rem)" data-arch />
      </section>

      <section id="couple" class="section couple">
        <div class="section-heading" data-reveal><Ornament flourish /><h2>{{ t('couple') }}</h2></div>
        <div class="portrait-grid">
          <article v-for="role in ['groom', 'bride']" :key="role" data-reveal>
            <div class="portrait-frame"><EditorialPhoto :photo="photos[role]" :lang="lang" sizes="(max-width: 640px) 42vw, 31vw" data-arch /></div>
            <p class="portrait-role" lang="km">{{ copy[role][0] }}</p>
            <h3 class="portrait-name">
              <span class="portrait-name-khmer" lang="km">
                <img :src="assetUrl('images/names/' + role + '-moul.svg')" :alt="wedding.portraitKhmerNames[role]" />
              </span>
              <span class="portrait-name-english" lang="en">{{ wedding[role] }}</span>
            </h3>
          </article>
        </div>
      </section>

      <section class="cinematic countdown" data-parallax>
        <EditorialPhoto :photo="photos.rings" :lang="lang" decorative />
        <div class="cinematic-content" data-reveal>
          <Ornament flourish />
          <h2>{{ t('countdown') }}</h2>
          <div class="count-grid">
            <div v-for="(value, position) in remaining" :key="position">
              <strong>{{ number.format(value) }}</strong><span>{{ copy.units[position][lang] }}</span>
            </div>
          </div>
          <p>{{ t('when') }} · {{ wedding.receptionTime[lang] }}</p>
        </div>
      </section>

      <section class="section romance">
        <div class="section-heading" data-reveal><Ornament flourish /><h2>{{ t('romance') }}</h2></div>
        <div class="romance-photos">
          <EditorialPhoto class="garden" :photo="photos.garden" :lang="lang" sizes="(max-width: 640px) 76vw, 54vw" data-reveal />
          <EditorialPhoto class="lake" :photo="photos.lake" :lang="lang" sizes="(max-width: 640px) 62vw, 40vw" data-reveal />
        </div>
        <p class="romance-caption" lang="en" aria-hidden="true">{{ wedding.groom }} &amp; {{ wedding.bride }}</p>
      </section>

      <section id="schedule" class="section schedule">
        <div class="section-heading" data-reveal><Ornament flourish /><h2>{{ t('schedule') }}</h2></div>
        <div class="schedule-days">
          <article v-for="{ day, events } in wedding.schedule" :key="day" class="schedule-day" data-reveal>
            <h3><CalendarDays aria-hidden="true" :size="19" />
              <time :datetime="day">{{ date.format(new Date(eventDate(day, '12:00'))) }}</time>
            </h3>
            <ol class="timeline">
              <li v-for="[time, khmerTitle, englishTitle] in events" :key="time" :class="{ reception: eventDate(day, time) === wedding.reception }">
                <time :datetime="eventDate(day, time)">{{ clock.format(new Date(eventDate(day, time))) }}</time>
                <p>{{ khmer ? khmerTitle : englishTitle }}</p>
              </li>
            </ol>
          </article>
        </div>
      </section>

      <PhotoGallery :lang="lang" />

      <VenueMapSection :details="wedding" :lang="lang" :active="opened" />

      <section class="cinematic closing">
        <EditorialPhoto :photo="photos.closing" :lang="lang" />
        <div class="cinematic-content" data-reveal>
          <Ornament />
          <h2>{{ t('thanks') }}</h2>
          <p>{{ t('gratitude') }}</p>
          <p class="display closing-names">{{ names[0] }} <i>&amp;</i> {{ names[1] }}</p>
          <p class="date-line">{{ t('when') }}</p>
          <Ornament flourish />
        </div>
      </section>
    </main>
    <audio v-if="musicSource" ref="audio" :src="musicSource" preload="none" loop
      @play="syncPlayback" @playing="syncPlayback" @pause="syncPlayback" @ended="syncPlayback"
      @error="reportMusicError"></audio>
    <p v-if="feedback" class="feedback" role="status">{{ t(feedback) }} <button type="button" :aria-label="t('close')" @click="feedback = ''"><X :size="16" /></button></p>
    <dialog ref="shareDialog" class="share-dialog" :aria-label="t('share')">
      <form method="dialog"><button class="icon-button" :aria-label="t('close')"><X /></button></form>
      <label for="share-url">{{ t('shareFallback') }}</label>
      <input id="share-url" :value="pageUrl" readonly @focus="$event.target.select()" />
    </dialog>
  </div>
</template>
