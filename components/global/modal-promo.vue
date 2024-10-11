<script setup lang="ts">
import { dataLayer } from "@/utils/Utils"
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

defineProps<{
  img?: string
  title?: string
  date?: string
  place?: string
  price?: string
  numberPeople?: string
  description?: string
  tnc?: any
  button?: any
}>()

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")

const handleDatalayer = (title: any, price: any) => {
  dataLayer({
    event: "click_offer_book_now",
    content_title: title,
    content_price: price,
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
      <NuxtImg
        loading="lazy"
        :src="`/img/common/img_gfx-right-modal${
          isSuperClub === true ? '-dark' : ''
        }.png`"
        class="img-fluid img-gfx"
        alt="gfx"
      />
      <div class="container modal-container h-100">
        <div class="row row-5">
          <div class="col-md-5 col-left">
            <AntiRatioImage
              :src="img"
              alt="promo"
              ratio="r-316-499"
              class="img-fluid img-modal mb-4"
            />
          </div>
          <div class="col-md-7 col-right">
            <h2 class="events-title mb-2">
              {{ title }}
            </h2>
            <div class="date-wrapper">
              <h4 v-if="date" class="date">VALID UNTIL {{ date }}</h4>
              <!-- <p class="place">{{ place }}</p> -->
            </div>
            <div class="body-wrapper">
              <div class="row mb-3">
                <div v-if="price" class="col-md-6">
                  <h6 class="label">Start from</h6>
                  <p class="mb-0">{{ price }}</p>
                </div>
                <div v-if="numberPeople" class="col-md-6">
                  <h6 class="label">Capacity</h6>
                  <p class="mb-0">{{ numberPeople }}</p>
                </div>
              </div>
              <div v-if="description" v-html="description" class="mb-4" />
              <div v-if="tnc">
                <h6 class="text-muted text-uppercase">Terms & Conditions</h6>
                <ul class="list-benefit">
                  <li v-for="(item, i) in tnc" class="benefit-item" :key="i">
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div class="row">
                <div class="col-md-10">
                  <AntiButton
                    variant="primary"
                    class="btn-block mb-5"
                    :link="button.link"
                    @click="() => handleDatalayer(title, price)"
                  >
                    {{ button.label }}
                  </AntiButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
