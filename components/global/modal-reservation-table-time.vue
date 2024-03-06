<script setup lang="ts">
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

const outlet_id = useCookie<number>("outlet_id").value

const store = useReservation()

const priceClass = (id: number) => {
  if (id === 1) return "all-day"
  else if (id === 2) return "first-half"
  else if (id === 3) return "second-half"
  else return ""
}

const handleSelect = (selectedTime: any) => {
  dataLayer({
    event: "choose_spot_time",
    spot_visit: data.category.name,
    spot_place: data.category.atlas_table.name,
    button_click: selectedTime.group.name,
  })
  store.clickTime(selectedTime)
  emit("confirm")
}

// const checkTime = (time: string) => {
//   const selectedDate = store.selectedDate.date
//   const dateNow = dayjs().format("YYYY-MM-DD")

//   if (selectedDate === dateNow) {
//     const timeNow = dayjs().format("hh:mm")

//     console.log("timeNow", timeNow)
//     console.log("isbefore", timeNow.isAfter(time))
//   }

//   console.log("selectedDate", selectedDate)
//   console.log("dateNow", dateNow)
// }

// console.log("data", data)

// onMounted(() => {
//   checkTime()
// })

console.log("data", data)
</script>

<template>
  <VueFinalModal
    class="modal-reservation modal-second"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-lg py-0">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('close')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="card-section px-4">
        <div class="card-body">
          <h1 class="text-secondary text-uppercase pt-4 pt-md-0">
            CHOOSE YOUR <br />
            ENTRANCE TIME
          </h1>
          <button
            class="btn d-flex p-0 mb-3"
            v-tooltip="{
              triggers: ['hover', 'click'],
              content:
                'There’s 1 hour grace period after finished time, for half day booking.',
            }"
          >
            <img
              :src="`/img/common/img_icon-info-round${
                outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
              }.svg`"
              class="img-fluid mr-2"
              alt="info"
            />
            <h6 class="mb-0 text-secondary">About Entry Time</h6>
          </button>
          <ul v-if="data.prices" class="type-list">
            <li
              v-for="(item, i) in data.prices"
              class="type-item"
              :class="[
                priceClass(item.group.id),
                item.status !== TABLE_MAP_STATUS.Reservation ? 'disabled' : '',
              ]"
              @click="
                () => {
                  if (item.status === TABLE_MAP_STATUS.Reservation)
                    handleSelect(item)
                }
              "
              :key="i"
            >
              <div class="type-col-left">
                <span class="label">{{ item.group.name }}</span>
                <span class="time">
                  ({{ convertTo12HourFormat(item.group.start_time) }} -
                  {{ convertTo12HourFormat(item.group.end_time) }})
                </span>
              </div>
              <div class="type-col-right">
                <span class="price">
                  {{ currencyConverter(item.price, store.currency) }}
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
