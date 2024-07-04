import Vue3Toastify, { toast } from "vue3-toastify"
import "vue3-toastify/dist/index.css"

declare module "#app" {
  interface NuxtApp {
    $toast: any
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(Vue3Toastify, {
    autoClose: 5000,
    dangerouslyHTMLString: true,
    theme: "colored",
    hideProgressBar: true,
    transition: "slide",
    position: "top-center",
  })

  return {
    provide: { toast },
  }
})
