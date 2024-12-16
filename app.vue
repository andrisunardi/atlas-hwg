<script setup>
// import "vue3-toastify/dist/index.css"
// import "vue-select/dist/vue-select.css"
// import "vue-tel-input/vue-tel-input.css"
import "swiper/css"
import "swiper/css/navigation"

import moment from "moment-timezone"
import { ModalsContainer } from "vue-final-modal"

useHead({
  script: [
    {
      type: "text/javascript",
      innerHTML: `
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "obp9xd7yss");
      `,
    },
  ],
  __dangerouslyDisableSanitizers: ["script"],
})

const seoMeta = {
  title: "World's Biggest Beach Club & Super Club in Bali | Atlas Beach Fest",
  description:
    "Escape to paradise at Atlas Beach Club, the ultimate coastal experience with pristine sands, exclusive loungers, & tropical cocktails. Unwind & embrace pure bliss at the world's biggest beach club. Plan your visit now!",
  image: "/favicon/richlink.png",
}

useSeoMeta({
  ogSiteName: "Atlas Beach Club Bali",
  title: seoMeta.title,
  ogTitle: seoMeta.title,
  description: seoMeta.description,
  ogDescription: seoMeta.description,
  ogImage: seoMeta.image,
  twitterTitle: seoMeta.title,
  twitterDescription: seoMeta.description,
  twitterCard: "summary_large_image",
})

const route = useRoute()
const isSuperClub = ref(route.path.includes("super-club"))

const _page = usePage()
const nuxtApp = useNuxtApp()
moment.tz.setDefault("Asia/Makassar")

nuxtApp?.hook("page:finish", () => {
  window.scrollTo(0, 0)
})

async function changeTheme() {
  const beachClubTheme = () => {
    document.querySelector("body").classList.remove("bd-dark")
    document.documentElement.style.setProperty("--primary", "#12C9D3")
    document.documentElement.style.setProperty("--secondary", "#374299")
    document.documentElement.style.setProperty("--modal-bg", "#ffffff")
    document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")
    document.documentElement.style.setProperty("--bd-wrapper", "#ffffff")

    if (route.fullPath.includes("reservation"))
      document.querySelector("body").classList.add("bd-reservation")
    else document.querySelector("body").classList.remove("bd-reservation")
  }

  const superClubTheme = () => {
    document.querySelector("body").classList.add("bd-dark")
    document.documentElement.style.setProperty("--primary", "#EE9522")
    document.documentElement.style.setProperty("--secondary", "#ffffff")
    document.documentElement.style.setProperty("--modal-bg", "#000000")
    document.documentElement.style.setProperty("--cyan-light", "#1e1e1e")
    document.documentElement.style.setProperty("--bd-wrapper", "#121212")
    document.querySelector("body").classList.remove("bd-reservation")
  }

  if (isSuperClub.value) superClubTheme()
  else beachClubTheme()
}

watch(
  () => route.fullPath,
  async (value) => {
    isSuperClub.value = value.includes("super-club")

    changeTheme()

    if (_page?.toast?.status) {
      await useNuxtApp()?.$toast[_page?.toast?.status](_page?.toast?.message)
      _page.$reset()
    }
  }
)

onMounted(() => {
  changeTheme()
})
</script>

<template>
  <NuxtLayout>
    <div>
      <NuxtPage />
    </div>
  </NuxtLayout>
  <ModalsContainer />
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

<!-- 
const changeHeight = () => {
  const vh = window.innerHeight * 0.01
  document.documentElement.style.setProperty("--vh", `${vh}px`)
}

const qiscusScript = () => {
  const s = document.createElement("script")
  s.type = "text/javascript"
  s.src =
    "https://s3-ap-southeast-1.amazonaws.com/qiscus-sdk/public/qismo/qismo-v4.js"
  s.async = true
  s.onload = s.onreadystatechange = () => {
    // Initialize Qismo inside the onload event
    new Qismo("inipp-07ehbiiz8ocampv", {
      options: {
        channel_id: 128790,
        extra_fields: [],
        widgetCustomCSS: ".qcw-user-status { display: none }",
      },
    })
  }

  const t = document.getElementsByTagName("script")[0]
  t.parentNode.insertBefore(s, t)
}

const megatixScript = () => {
  let tagscript = document.createElement("script")
  tagscript.setAttribute("src", "https://megatix.co.id/js/widgets/megatix.js")
  tagscript.setAttribute("defer", true)
  tagscript.setAttribute("async", true)
  document.head.appendChild(tagscript)
}

onMounted(() => {
  // megatixScript()
  // qiscusScript()

  changeHeight()
  window.addEventListener("resize", changeHeight)
})

onBeforeUnmount(() => {
  window.removeEventListener("resize", changeHeight)
}) -->
