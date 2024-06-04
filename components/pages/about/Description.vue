<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
  outlet_id: {
    type: Number,
    required: true,
  },
})

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")

const [trigger, anim] = useScrollAnim()
</script>

<template>
  <section class="sc-about-description py-main" ref="trigger">
    <img
      :src="`/img/about/img_about-desc${!isSuperClub ? '' : '-super'}-gfx.svg`"
      class="img-fluid img-gfx"
      alt="gfx"
    />
    <img
      :src="`/img/about/img_about-desc${!isSuperClub ? '' : '-super'}-gfx.svg`"
      class="img-fluid img-gfx gfx-2"
      alt="gfx"
    />
    <div class="container mw-xl">
      <h2 class="text-center position-relative" :class="anim(1, 'fadeIn')">
        {{ data.text }}
      </h2>
    </div>
  </section>
</template>
