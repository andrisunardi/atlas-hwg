<script setup lang="ts">
// ** Models

// ** Hooks
import { useWindowSize } from "~/hooks/useWindowSize"
import type { MenuData } from "~/models/FoodMenu"

defineOptions({
  inheritAttrs: false,
})

const isScrollButton = ref<boolean>(false)

const { menusData } = defineProps({
  menusData: {
    type: Object as PropType<MenuData>,
    default: {},
    required: false,
  },
})
const { isSm, isMd } = useWindowSize()

const scrollOffset = computed(() => {
  if (isSm.value) return 180
  if (isMd.value) return 200
  return 110
})

onMounted(() => {
  setTimeout(() => {
    isScrollButton.value = true
  }, 1000)
})
</script>
<template>
  <div class="sc-image-menu">
    <section>
      <div id="top" />
      <!-- <div
        ref="targetLabel"
        class="label-img"
        :id="menu?.name"
        :style="{
          backgroundColor: menu?.label?.bgColorInline,
          color: menu?.label?.colorInline,
        }"
      >
        <span class="label-text">{{ menu?.label?.text }}</span>
      </div> -->
      <div class="image-wrapper">
        <div v-for="(item, index) in menusData?.menuImages">
          <LazyAntiImage
            v-if="item"
            ref="targetImg"
            class="anti-image"
            alt="Menu Image"
            :placeholder="[50, 25]"
            :preload="true"
            :data-section="menusData?.name"
            :key="index"
            :src="item"
          />
        </div>
      </div>
      <div class="scroll-hint-top" v-if="menusData?.menuImages?.length > 1">
        <AntiButton
          variant=""
          class="btn-hint"
          v-scroll="{ target: `#top`, offset: scrollOffset }"
        >
          <div class="hint-chevron">
            <span class="chevron-1" />
            <span class="chevron-2" />
          </div>
          <span class="hint-text">BACK TO TOP</span>
        </AntiButton>
      </div>
    </section>
  </div>
</template>
