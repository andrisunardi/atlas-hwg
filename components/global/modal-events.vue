<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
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
              src="/img/whats-on/img_whason-detail.jpg"
              alt="Alan Walker"
              ratio="r-1-1"
              class="img-fluid mb-4 mb-md-0"
            />
          </div>
          <div class="col-md-7 col-right">
            <h2 class="events-title mb-0">Alan Walker</h2>
            <div class="date-wrapper">
              <h4 class="date">Saturday, 6 July 2023</h4>
              <p class="place">Atlas Night Club</p>
            </div>
            <div class="body-wrapper">
              <p>
                Ain’t no comeback like the comeback of the phenomenon
                world-class DJ, Alan Walker. Are you ready to witness his
                comeback performance on paradise island?
              </p>
              <AntiButton variant="primary" class="btn-block">
                Reserve
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
