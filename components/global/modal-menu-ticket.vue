<script setup lang="ts">
import moment from "moment-timezone"
import { TABLE_MAP_STATUS } from "@/utils/types/Reservation"
import { VueFinalModal } from "vue-final-modal"

import { dataLayer } from "@/utils/Utils"

const emit = defineEmits<{
  (e: "close"): void
  (e: "confirm"): void
}>()

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const page = usePage()
const outlet_id = page.getOutletId
// const tableSectionId = data.category.table_section.id

const store = useReservation()
const showMore = ref(false)

const isLoading = ref(false)

// const dataNoWalkIn = data.prices.filter((x: any) => x.group.id !== 7)
// const walkIndData = data.prices.find((x: any) => x.group.id === 7)

// const priceClass = (id: number) => {
//   if (id === 1 || id === 4) return "all-day"
//   else if (id === 2 || id === 5) return "first-half"
//   else if (id === 3 || id === 6) return "second-half"
//   else return ""
// }

// const handleSelect = async (selectedTime: any) => {
//   dataLayer({
//     event: "choose_spot_time",
//     spot_visit: data.category.name,
//     spot_place: data.name,
//     button_click: selectedTime.name,
//   })
//   // meta
//   dataLayer({
//     event: "choose_spot_time_477594907087579",
//     meta_event: "Choose_Spot_Time",
//   })
//   // tiktok
//   dataLayer({
//     event: "choose_spot_time_7246300868616716289",
//     tiktok_trigger_event: "choose_spot_time",
//   })

//   isLoading.value = true

//   await store.getCounterMessage(
//     store.selectedDate.date || moment(new Date()).format("YYYY-MM-DD"),
//     page.getOutletId,
//     selectedTime.group.id,
//     data.id
//   )

//   store.clickTime(selectedTime)
//   isLoading.value = false
//   emit("confirm")
// }

// const handleShowMore = () => (showMore.value = !showMore.value)
</script>

<template>
  <VueFinalModal
    class="modal-menu-ticket"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-lg py-0">
      <div class="close alt">
        <AntiButton variant="" class-name="p-1" @click="emit('close')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="img-section">
        <AntiImage
          v-for="(item, i) in data?.menu?.menuImages"
          :key="i"
          ref="targetImg"
          class="menu-img"
          alt="Menu Image"
          format="webp"
          :loading="undefined"
          :preload="true"
          :src="item"
        />
      </div>
      <div v-if="isLoading" class="atlas-loading-wrapper">
        <div class="atlas-loading">
          <img
            src="/img/navbar/img_navbar-primary.svg"
            class="img-fluid img-loading"
            alt="logo"
          />
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
