// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: [
    "~/assets/scss/node-sass/anti.css",
    "~/assets/scss/dart-sass/main.scss",
    "vue-final-modal/style.css",
  ],
  devtools: { enabled: false },
  modules: [
    "@nuxt/image",
    "@nuxt/image-edge",
    "@pinia/nuxt",
    "@pinia-plugin-persistedstate/nuxt",
    "nuxt-vue3-google-signin",
  ],
  googleSignIn: {
    clientId: process.env.GOOGLE_CLIENT_ID,
  },
  runtimeConfig: {
    version: "0.9.0",
    enviroment: "DEVELOPMENT",
    public: {
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL,
      // baseUrl: "https://customer.atlasbeachfest.com",
    },
    googleClientId: process.env.GOOGLE_CLIENT_ID,
  },
  image: {
    domains: ["**i.pcmag.com"],
  },
  plugins: [
    {
      src: "@/plugins/vue-marquee-text-component.js",
      mode: "client",
    },
    {
      src: "@/plugins/gtm.ts",
      mode: "client",
    },
  ],
  app: {
    head: {
      title:
        "World's Biggest Beach Club & Super Club in Bali | Atlas Beach Fest",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale-1" },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
    layoutTransition: { name: "layout", mode: "out-in" },
  },
})
