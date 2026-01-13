import { defineNuxtPlugin } from '#app'
import OkuMotion from 'oku-motion'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(OkuMotion)
})
