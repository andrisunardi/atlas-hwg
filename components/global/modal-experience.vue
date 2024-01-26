import { link } from 'fs';
<script setup lang="ts">
import { dataLayer } from "@/utils/Utils"
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

defineProps<{
  img?: string
  title?: string
  price?: string
  description?: string
  numberPeople?: string
  inclusions?: any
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
          <div class="col-md-5 col-left pt-4 pt-md-0">
            <AntiRatioImage
              v-if="img"
              :src="img"
              alt="Seminyak"
              ratio="r-1-1 r-md-4-5"
              class="img-fluid mb-4 mb-md-0"
            />
          </div>
          <div class="col-md-7 col-right">
            <h2 v-if="title" class="events-title mb-0">{{ title }}</h2>
            <div class="row row-0 header-content">
              <div v-if="price" class="col-6">
                <span>Start From</span>
                <p class="mb-0">{{ price }}</p>
              </div>
              <div v-if="numberPeople" class="col-6">
                <span>Capacity</span>
                <p class="mb-0">{{ numberPeople }}</p>
              </div>
            </div>
            <div class="body-wrapper">
              <p v-if="description">{{ description }}</p>
              <h6 class="text-uppercase text-muted">Inclusions</h6>
              <ul v-if="inclusions" class="list-benefit">
                <li
                  v-for="(item, i) in inclusions"
                  class="benefit-item"
                  :key="i"
                >
                  {{ item }}
                </li>
              </ul>
              <AntiButton
                variant="primary"
                class="btn-block mb-3"
                link="/reservation"
                @click="
                  () =>
                    dataLayer({
                      event: 'click_book_now_experience',
                      content_title: title,
                      content_price: price,
                    })
                "
              >
                Book Now
              </AntiButton>
              <!-- <div class="navigation-wrapper mb-5">
                <AntiButton variant="link-secondary prev">Prev</AntiButton>
                <AntiButton variant="link-secondary next">Next</AntiButton>
              </div> -->
              <!-- <p class="text-center small text-muted">
                Booking process will be handled by our customer service through
                WhatsApp
              </p> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
