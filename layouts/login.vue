<script setup>
import NavbarLogin from "@/components/global/navbar-login.vue"

useHead({
  bodyAttrs: {
    class: `bd-login`,
  },
})

onMounted(() => {
  document.querySelector("body").classList.remove("bd-dark")
  document.documentElement.style.setProperty("--primary", "#12C9D3")
  document.documentElement.style.setProperty("--secondary", "#374299")
  document.documentElement.style.setProperty("--modal-bg", "#ffffff")
  document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")
})
</script>

<template>
  <div>
    <NuxtLoadingIndicator />
    <div>
      <NavbarLogin />
      <slot />
    </div>
  </div>
</template>
