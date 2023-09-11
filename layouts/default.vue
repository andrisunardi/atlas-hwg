<template>
  <NuxtLoadingIndicator />
  <GlobalLoader />
  <div :class="!loaderState ? '' : 'd-none'">
    <GlobalNavbar />
    <slot></slot>
    <GlobalFooter />
  </div>
</template>

<script>
import "swiper/css"
import "swiper/css/navigation"
import GlobalNavbar from "@/components/global/navbar.vue"
import GlobalFooter from "@/components/global/footer.vue"
import GlobalLoader from "@/components/global/loader.vue"

import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

export default {
  components: { GlobalNavbar, GlobalFooter, GlobalLoader },
  computed: {
    loaderState() {
      return store.$state.loader // Access the global state
    },
  },
  mounted() {
    setTimeout(() => {
      store.loader = false // Set the loader value to false after 1500ms
    }, 1500)
  },
}
</script>

<style></style>
