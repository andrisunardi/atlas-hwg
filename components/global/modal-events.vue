<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

defineProps<{
  img?: string
  title?: string
  date?: string
  place?: string
  description?: string
  buttonText?: string
  buttonLink?: string
}>()

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="close">
      <AntiButton variant="" @click="emit('confirm')">
        <i class="ail ai-times" />
      </AntiButton>
    </div>
    <div class="modal-body-wrapper">
      <img
        :src="`/img/common/img_gfx-right-modal${
          isSuperClub ? '-dark' : ''
        }.png`"
        class="img-fluid img-gfx"
        alt="gfx"
      />
      <div class="container h-100 py-main">
        <div class="row row-5 h-100">
          <div class="col-md-5 col-left">
            <AntiRatioImage
              :src="img"
              alt="Alan Walker"
              ratio="r-1-1"
              class="img-fluid mb-4 mb-md-0"
            />
          </div>
          <div class="col-md-7 col-right">
            <h2 class="events-title mb-0">{{ title }}</h2>
            <div class="date-wrapper">
              <h4 class="date">{{ date }}</h4>
              <p class="place">{{ place }}</p>
            </div>
            <div class="body-wrapper">
              <p>
                {{ description }}
              </p>
              <AntiButton
                v-if="buttonText"
                variant="primary"
                class="btn-block"
                :link="buttonLink"
              >
                {{ buttonText }}
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
