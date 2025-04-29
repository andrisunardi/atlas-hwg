// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // devServer: {
  //   host: "172.16.8.135",
  //   port: 3000,
  // },
  ssr: false,
  css: [
    "~/assets/scss/node-sass/anti.css",
    "~/assets/scss/dart-sass/main.scss",
    "vue-final-modal/style.css",
    "vue-tel-input/vue-tel-input.css",
    "@vuepic/vue-datepicker/dist/main.css",
    "vue-select/dist/vue-select.css",
    "swiper/css",
    "swiper/css/navigation",
  ],

  // routeRules: {
  //   "/account/**": { ssr: true },
  //   "/beach-club/**": { swr: 360 },
  //   "/super-club/**": { swr: 360 },
  // },

  devtools: { enabled: true },

  modules: [
    "@nuxt/image",
    "@nuxt/image-edge",
    "@pinia/nuxt",
    "@pinia-plugin-persistedstate/nuxt",
    "nuxt-vue3-google-signin",
    "floating-vue/nuxt",
  ],

  image: {
    quality: 75,
    format: ["webp"],
  },

  googleSignIn: {
    clientId: process.env.GOOGLE_CLIENT_ID,
  },

  runtimeConfig: {
    version: "0.9.0",
    enviroment: "DEVELOPMENT",
    public: {
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL,
      dateAgeRestrictions: process.env.NUXT_PUBLIC_DATE_AGE_RESTRICTIONS,
      rootUrl: process.env.ROOT_URL,
      beachClubInstagramToken: process.env.BEACH_CLUB_INSTAGRAM_ACCESS_TOKEN,
      beachClubAppClientSecret: process.env.BEACH_CLUB_APP_CLIENT_SECRET,
      beachClubAppClientId: process.env.BEACH_CLUB_APP_CLIENT_ID,
      superClubInstagramToken: process.env.SUPER_CLUB_INSTAGRAM_ACCESS_TOKEN,
      superClubAppClientSecret: process.env.SUPER_CLUB_APP_CLIENT_SECRET,
      superClubAppClientId: process.env.SUPER_CLUB_APP_CLIENT_ID,
    },
    googleClientId: process.env.GOOGLE_CLIENT_ID,
  },

  plugins: ["@/plugins/gtm.ts"],

  app: {
    head: {
      title:
        "World's Biggest Beach Club & Super Club in Bali | Atlas Beach Fest",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale-1" },
      ],
      script: [
        {
          src: "https://chat.sleekflow.io/embed_iframe.js",
          "data-id": "travischatwidget",
          "data-companyid": "90fc5aca-a687-4ded-ada4-29b0cfc4c89d",
          type: "text/javascript",
        },
        {
          src: "https://megatix.co.id/js/widgets/megatix.js",
          defer: true,
          async: true,
        },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
    layoutTransition: { name: "layout", mode: "out-in" },
  },

  compatibilityDate: "2025-04-18",
})
