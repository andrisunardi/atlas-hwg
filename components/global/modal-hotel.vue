import { link } from 'fs';
<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const props = defineProps<{
  img?: string
  title?: string
  price?: string
  inclusions?: any
  benefits?: any
}>()

const switchTab = ref({ type: "inclusions", list: props.inclusions })

function switchTabClick(data: any) {
  switchTab.value = data
}

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")

const dataLayer = () => {
  window.dataLayer?.push({
    event: "click_hotel_partner_booknow",
    content_title: props.title,
    content_price: props.price,
  })
}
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
            <h2 class="events-title mb-0">{{ title }}</h2>
            <div class="date-wrapper">
              <h4 class="date">{{ price }}</h4>
            </div>
            <div class="body-wrapper">
              <div class="atlas-switch-wrapper">
                <ul :class="['atlas-switch']">
                  <li
                    :class="[
                      'switch-item',
                      switchTab.type === 'inclusions' ? 'active' : '',
                    ]"
                    @click="
                      switchTabClick({ type: 'inclusions', list: inclusions })
                    "
                  >
                    HOTEL INCLUSIONS
                  </li>
                  <li
                    :class="[
                      'switch-item',
                      switchTab.type === 'benefits' ? 'active' : '',
                    ]"
                    @click="
                      switchTabClick({ type: 'benefits', list: benefits })
                    "
                  >
                    ATLAS BENEFITS
                  </li>
                </ul>
              </div>
              <ul class="list-benefit">
                <li
                  v-for="(item, i) in switchTab.list"
                  class="benefit-item"
                  :key="i"
                >
                  {{ item }}
                </li>
              </ul>
              <AntiButton
                variant="primary"
                class="btn-block mb-3"
                @click="dataLayer"
                link="https://reservation.atlasbeachfest.com/"
              >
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
