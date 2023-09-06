<template>
  <NuxtLoadingIndicator />
  <div :class="!loaderState ? '' : 'd-none'">
    <GlobalNavbar />
    <slot></slot>
  </div>
</template>

<script>
import "swiper/css"
import "swiper/css/navigation"
import GlobalNavbar from "@/components/global/navbar.vue"

export default {
  components: { GlobalNavbar },
}
</script>

<style></style>
