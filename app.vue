<script setup>
import "vue3-toastify/dist/index.css"
import "vue-select/dist/vue-select.css"
import "vue-tel-input/vue-tel-input.css"

import "splitting/dist/splitting.css"
import "splitting/dist/splitting-cells.css"

import moment from "moment-timezone"

const seoMeta = {
  title: "World's Biggest Beach Club & Super Club in Bali | Atlas Beach Fest",
  description:
    "Escape to paradise at Atlas Beach Club, the ultimate coastal experience with pristine sands, exclusive loungers, & tropical cocktails. Unwind & embrace pure bliss at the world's biggest beach club. Plan your visit now!",
  image: "/favicon/richlink.png",
}

useSeoMeta({
  title: seoMeta.title,
  ogTitle: seoMeta.title,
  description: seoMeta.description,
  ogDescription: seoMeta.description,
  ogImage: seoMeta.image,
  twitterTitle: seoMeta.title,
  twitterDescription: seoMeta.description,
  twitterCard: "summary_large_image",
})

const nuxtApp = useNuxtApp()
moment.tz.setDefault("Asia/Makassar")

nuxtApp.hook("page:finish", () => {
  window.scrollTo(0, 0)
})

// const changeHeight = () => {
//   const vh = window.innerHeight * 0.01
//   document.documentElement.style.setProperty("--vh", `${vh}px`)
// }

// const qiscusScript = () => {
//   const s = document.createElement("script")
//   s.type = "text/javascript"
//   s.src =
//     "https://s3-ap-southeast-1.amazonaws.com/qiscus-sdk/public/qismo/qismo-v4.js"
//   s.async = true
//   s.onload = s.onreadystatechange = () => {
//     // Initialize Qismo inside the onload event
//     new Qismo("inipp-07ehbiiz8ocampv", {
//       options: {
//         channel_id: 128790,
//         extra_fields: [],
//         widgetCustomCSS: ".qcw-user-status { display: none }",
//       },
//     })
//   }

//   const t = document.getElementsByTagName("script")[0]
//   t.parentNode.insertBefore(s, t)
// }

// const megatixScript = () => {
//   let tagscript = document.createElement("script")
//   tagscript.setAttribute("src", "https://megatix.co.id/js/widgets/megatix.js")
//   tagscript.setAttribute("defer", true)
//   tagscript.setAttribute("async", true)
//   document.head.appendChild(tagscript)
// }

// onMounted(() => {
//   // megatixScript()
//   // qiscusScript()

//   changeHeight()
//   window.addEventListener("resize", changeHeight)
// })

// onBeforeUnmount(() => {
//   window.removeEventListener("resize", changeHeight)
// })
</script>

<template>
  <NuxtLayout>
    <div>
      <NuxtPage />
    </div>
  </NuxtLayout>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

.layout-enter-active,
.layout-leave-active {
  transition: all 0.4s;
}
.layout-enter-from,
.layout-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
