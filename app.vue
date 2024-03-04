<script setup>
import "vue3-toastify/dist/index.css"
import "vue-select/dist/vue-select.css"
import "vue-tel-input/vue-tel-input.css"

import "splitting/dist/splitting.css"
import "splitting/dist/splitting-cells.css"

import moment from "moment-timezone"

const nuxtApp = useNuxtApp()
moment.tz.setDefault("Asia/Makassar")

nuxtApp.hook("page:finish", () => {
  window.scrollTo(0, 0)
})

const changeHeight = () => {
  const vh = window.innerHeight * 0.01
  document.documentElement.style.setProperty("--vh", `${vh}px`)
}

onMounted(() => {
  changeHeight()
  window.addEventListener("resize", changeHeight)
})

onBeforeUnmount(() => {
  window.removeEventListener("resize", changeHeight)
})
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
