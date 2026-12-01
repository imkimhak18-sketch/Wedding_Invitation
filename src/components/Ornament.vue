<script setup>
defineProps({ flourish: Boolean })
</script>

<template>
  <svg v-if="flourish" viewBox="0 0 240 32" fill="none" aria-hidden="true" class="flourish">
    <path d="M1 16h75c19 0 23-13 32-12 7 0 6 12 0 12-4 0-6-3-4-6M239 16h-75c-19 0-23-13-32-12-7 0-6 12 0 12 4 0 6-3 4-6M73 16c15 0 24 11 36 10m58-10c-15 0-24 11-36 10" stroke="currentColor" />
    <path d="m120 7 6 9-6 9-6-9zM81 16l5-4 5 4-5 4zm68 0 5-4 5 4-5 4z" fill="currentColor" />
  </svg>
  <svg v-else viewBox="0 0 100 105" fill="none" aria-hidden="true" class="lotus">
    <g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path d="M50 6C47 21 33 26 33 42c0 11 7 17 17 22 10-5 17-11 17-22C67 26 53 21 50 6Z" />
      <path d="M50 21c-3 8-9 13-9 21 0 6 4 11 9 14 5-3 9-8 9-14 0-8-6-13-9-21ZM33 46C26 33 10 35 6 25c-2 18 9 33 25 38-9-4-19 1-24 8 10-2 20 10 33 5l10-7 10 7c13 5 23-7 33-5-5-7-15-12-24-8 16-5 27-20 25-38-4 10-20 8-27 21M13 43c8 7 17 12 25 19m49-19c-8 7-17 12-25 19M21 70c5 1 11 5 18 1m40-1c-5 1-11 5-18 1M40 81l10 17 10-17-10-7zM50 83v8" />
      <path d="m50 37 4 7-4 7-4-7z" fill="currentColor" />
    </g>
  </svg>
</template>
