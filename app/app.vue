<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})


</script>

<template>
  <UApp>
    <UMain>
      <div class="bg-gradient-to-br from-black via-slate-950 to-slate-700">

        <NuxtPage />
      </div>
    </UMain>
  </UApp>
</template>
