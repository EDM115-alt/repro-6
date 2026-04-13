export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: [
    "nuxt-og-image",
  ],
  ogImage: {
    buildCache: true,
    enabled: true,
    zeroRuntime: true,
  },
})
