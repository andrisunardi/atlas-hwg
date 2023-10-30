import { link } from 'fs';
<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const switchTab = ref(0)

function switchTabClick(id: any) {
  switchTab.value = id
}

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
              src="/img/hotelspartners/img_hotelspartners-dummy-1.jpg"
              alt="Seminyak"
              ratio="r-1-1 r-md-9-16"
              class="img-fluid mb-4 mb-md-0"
            />
          </div>
          <div class="col-md-7 col-right">
            <h2 class="events-title mb-0">JAMBULUWUK SEMINYAK</h2>
            <div class="date-wrapper">
              <h4 class="date">IDR8.500.000</h4>
            </div>
            <div class="body-wrapper">
              <div class="atlas-switch-wrapper">
                <ul :class="['atlas-switch']">
                  <li
                    :class="['switch-item', switchTab === 0 ? 'active' : '']"
                    @click="switchTabClick(0)"
                  >
                    HOTEL INCLUSIONS
                  </li>
                  <li
                    :class="['switch-item', switchTab === 1 ? 'active' : '']"
                    @click="switchTabClick(1)"
                  >
                    ATLAS BENEFITS
                  </li>
                </ul>
              </div>
              <ul class="list-benefit">
                <li class="benefit-item">1 (one) night stay</li>
                <li class="benefit-item">Welcome drink for 4 pax</li>
                <li class="benefit-item">Early check-in and late check-out</li>
                <li class="benefit-item">
                  Free pick up from Ngurah Rai International Airport to hotel
                </li>
              </ul>
              <AntiButton variant="primary" class="btn-block mb-3">
                Book Now
              </AntiButton>
              <p class="text-center small text-muted">
                Booking process will be handled by our customer service through
                WhatsApp
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
