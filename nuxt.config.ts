// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: [
    "~/assets/scss/node-sass/anti.css",
    "~/assets/scss/dart-sass/main.scss",
    "vue-final-modal/style.css",
  ],
  devtools: { enabled: true },
  modules: [
    "@nuxt/image",
    "@nuxt/image-edge",
    "@pinia/nuxt",
    "@pinia-plugin-persistedstate/nuxt",
  ],
  pinia: {
    autoImports: ["defineStore", ["defineStore", "definePiniaStore"]],
  },
  runtimeConfig: {
    version: "0.9.0",
    enviroment: "DEVELOPMENT",
    public: {
      baseUrl: "https://dev-panelcustomer-atlas.holywings.id",
      // baseUrl: "https://customer.atlasbeachfest.com",
    },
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
      title: "Atlas Beach Fest",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale-1" },
        { hid: "description", name: "description", content: "Atlas" },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
    layoutTransition: { name: "layout", mode: "out-in" },
  },
})
