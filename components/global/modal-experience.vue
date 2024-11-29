<script setup lang="ts">
import { dataLayer, formatPrice } from "~/utils/Utils"
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
  (e: "close"): void
}>()

const router = useRouter()

const route = useRoute()
const isSuperClub = computed(() => route.path.includes("super-club"))

const store = useSection()
const reserve_store = useReservation()
const { selectedSection } = store

const handleReserve = () => {
  if (selectedSection.button) window.open(selectedSection.button.link, "_blank")
  else {
    reserve_store.$reset()
    emit("confirm")
    // reserve_store.clickSection(selectedSection)
    reserve_store.tablesCardFromLanding([selectedSection])
    dataLayer({
      event: "click_reserve_experience",
      content_title: selectedSection.name,
      content_price: selectedSection.price,
    })

    localStorage.setItem("item_reserve", "click_reserve_experience")
    localStorage.setItem("item_name", "Click Reserve Experience")
    router.push(
      `/${
        isSuperClub ? "super-club" : "beach-club"
      }/reservation?section=selected`
    )
  }
}
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
    :esc-to-close="false"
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
              v-if="selectedSection.image_url"
              :src="selectedSection.image_url"
              alt="Image"
              ratio="r-1-1 r-md-4-5"
              class="img-fluid mb-4 mb-md-0"
            />
          </div>
          <div class="col-md-7 col-right">
            <h2 v-if="selectedSection.name" class="events-title mb-0">
              {{ selectedSection.name }}
            </h2>
            <div class="row row-0 header-content">
              <div v-if="selectedSection.price" class="col-6">
                <span>Start From</span>
                <p class="mb-0">IDR{{ formatPrice(selectedSection.price) }}</p>
              </div>
              <div v-if="selectedSection.maximum_capacity" class="col-6">
                <span>Capacity</span>
                <p class="mb-0">
                  {{ selectedSection.maximum_capacity }} Persons
                </p>
              </div>
            </div>
            <div class="body-wrapper">
              <p v-if="selectedSection.description">
                {{ selectedSection.description }}
              </p>
              <h6
                v-if="selectedSection.benefits"
                class="text-uppercase text-muted"
              >
                Inclusions
              </h6>
              <ul v-if="selectedSection.benefits" class="list-benefit">
                <li
                  v-for="(item, i) in selectedSection.benefits"
                  class="benefit-item"
                  :key="i"
                >
                  {{ item }}
                </li>
              </ul>
              <slot />
              <AntiButton
                variant="primary"
                class="btn-block mb-3"
                @click="handleReserve"
              >
                Reserve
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
