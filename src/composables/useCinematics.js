import { nextTick, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useCinematics(root, cover, opened, opening) {
  let media
  let door
  let finishOpening
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const finishOnPreferenceChange = (event) => {
    if (event.matches && opening.value) {
      door?.kill()
      finishOpening?.()
    }
  }
  reduced.addEventListener('change', finishOnPreferenceChange)

  async function open(skip = false) {
    if (opened.value) return
    if (opening.value) {
      if (skip) {
        door?.kill()
        return finishOpening?.(true)
      }
      return
    }
    opening.value = true
    finishOpening = async (skipMotion = false) => {
      opened.value = true
      opening.value = false
      await nextTick()
      root.value.querySelector('#hero').focus({ preventScroll: true })
      if (skipMotion) return
      media = gsap.matchMedia(root.value)
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-content > *', { opacity: 0, y: 14, duration: 1.05, stagger: .12, ease: 'power2.out', clearProps: 'opacity,transform' })
        gsap.fromTo('.hero-art.has-photo img, .hero-art:not(.has-photo)', { scale: 1 }, { scale: 1.06, duration: 6, ease: 'power1.out', clearProps: 'transform' })
        for (const element of root.value.querySelectorAll('[data-reveal]')) {
          gsap.from(element, {
            opacity: 0, y: 24, duration: .85, ease: 'power2.out', clearProps: 'opacity,transform',
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          })
        }
        for (const element of root.value.querySelectorAll('[data-arch]')) {
          gsap.from(element, {
            clipPath: 'inset(0 0 100% 0)', duration: 1.25, ease: 'power2.inOut', clearProps: 'clipPath',
            scrollTrigger: { trigger: element, start: 'top 89%', once: true },
          })
        }
        for (const element of root.value.querySelectorAll('[data-parallax]')) {
          gsap.fromTo(element.querySelector('.editorial-photo'), { yPercent: -3, scale: 1.08 }, {
            yPercent: 3, scale: 1.14, ease: 'none',
            scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 },
          })
        }
        const galleryItems = root.value.querySelectorAll('[data-gallery-item]')
        if (galleryItems.length) {
          gsap.from(galleryItems, {
            opacity: 0, y: 8, duration: .24, stagger: { amount: .16 }, ease: 'power2.out', clearProps: 'opacity,transform',
            scrollTrigger: { trigger: '.gallery-grid', start: 'top 96%', once: true },
          })
        }
        gsap.from('.formal-frame', {
          scaleX: .9, opacity: 0, duration: 1.4, clearProps: 'opacity,transform',
          scrollTrigger: { trigger: '.formal', start: 'top 80%', once: true },
        })
      })
    }
    if (skip || reduced.matches) return finishOpening(skip)
    door = gsap.timeline({ onComplete: finishOpening })
    const panel = cover.value
    door.to(panel.querySelector('.cover-content'), { opacity: 0, duration: .35 })
      .to(panel.querySelector('.door-left'), { rotateY: -83, duration: 1.12, ease: 'power2.inOut' }, .12)
      .to(panel.querySelector('.door-right'), { rotateY: 83, duration: 1.12, ease: 'power2.inOut' }, .12)
      .to(panel, { opacity: 0, duration: .58 }, .72)
  }

  onUnmounted(() => {
    reduced.removeEventListener('change', finishOnPreferenceChange)
    door?.kill()
    media?.revert()
  })
  return open
}
