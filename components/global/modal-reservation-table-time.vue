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
console.log(data.category.table_section)

const page = usePage()
const outlet_id = page.getOutletId
const tableSectionId = data.category.table_section.id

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

const handleSelect = async (selectedTime: any) => {
  dataLayer({
    event: "choose_spot_time",
    spot_visit: data.category.name,
    spot_place: data.name,
    button_click: selectedTime.name,
  })
  // meta
  dataLayer({
    event: "choose_spot_time_477594907087579",
    meta_event: "Choose_Spot_Time",
  })
  // tiktok
  dataLayer({
    event: "choose_spot_time_7246300868616716289",
    tiktok_trigger_event: "choose_spot_time",
  })

  isLoading.value = true

  await store.getCounterMessage(
    store.selectedDate.date || moment(new Date()).format("YYYY-MM-DD"),
    page.getOutletId,
    selectedTime.group.id,
    data.id
  )

  store.clickTime(selectedTime)
  isLoading.value = false
  emit("confirm")
}

const handleShowMore = () => (showMore.value = !showMore.value)
</script>

<template>
  <VueFinalModal
    class="modal-reservation modal-second"
    content-class="modal modal-time"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-lg py-0">
      <div class="close alt">
        <AntiButton variant="" class-name="p-1" @click="emit('close')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="card-section ab-testing">
        <div class="card-header d-md-none">
          <div class="position-relative">
            <AntiRatioImage
              v-if="data.category.img || data.category.image_url"
              :src="data.category.img || data.category.image_url"
              class-name="img-fluid"
              alt="Image"
              ratio="r-21-9"
              class="img-fluid"
            />
            <div class="header-text">
              <div
                v-if="data?.category?.announcement"
                class="wrapper-flag mb-0"
              >
                <span v-show="tableSectionId !== 13">
                  {{ data?.category?.announcement }}
                </span>
              </div>
              <p class="text-uppercase mb-0">
                {{ data?.category?.table_section?.name }}
              </p>
              <div class="d-flex justify-content-between">
                <h4 class="text-uppercase">
                  {{ data?.name }}
                </h4>
                <div class="title-benefit-item text-white">
                  Up to {{ data?.category?.maximum_capacity }} People
                </div>
              </div>
            </div>
          </div>
          <!-- <div class="header-body">
            <ul
              class="list-benefit-reservation my-0 pt-3"
              :class="showMore ? '' : 'd-none'"
            >
              <li
                v-for="(item, i) in data?.category?.benefits"
                class="benefit-item text-white"
                :key="i"
              >
                {{ item }}
              </li>
            </ul>
            <div class="d-flex d-md-none justify-content-end">
              <AntiButton variant="link" @click="handleShowMore">
                {{
                  showMore
                    ? "View Less"
                    : `View ${data?.category?.benefits.length}+ benefits`
                }}
                <i :class="`air ai-angle-${showMore ? 'up' : 'down'}`" />
              </AntiButton>
            </div>
          </div> -->
        </div>
        <div class="card-body">
          <div class="ab-benefits mb-4">
            <ul
              class="list-benefit-reservation my-0"
              :class="showMore ? '' : 'd-none'"
            >
              <li
                v-if="data?.category?.benefits?.length > 0"
                v-for="(item, i) in data?.category?.benefits"
                class="benefit-item"
                :key="i"
              >
                {{ item }}
              </li>
            </ul>
            <div
              v-if="data?.category?.benefits?.length > 0"
              class="button-show"
            >
              <AntiButton
                variant="link"
                class-name="text-center text-secondary"
                @click="handleShowMore"
              >
                <span>
                  {{
                    showMore
                      ? "View Less"
                      : `View ${data?.category?.benefits?.length}+ benefits`
                  }}
                </span>
                <i
                  :class="`ais ai-angle-${showMore ? 'up' : 'down'} ml-1`"
                  :style="{ fontSize: '16px' }"
                />
              </AntiButton>
            </div>
          </div>

          <div class="body-content">
            <h2 class="h1 text-secondary text-uppercase">
              CHOOSE YOUR <br class="d-md-block d-none" />
              SESSION
            </h2>
            <div class="wrapper-tooltip-reservation">
              <button
                class="btn d-flex p-0"
                v-tooltip="{
                  triggers: ['hover', 'click'],
                  content: `In most cases, our team may be able to <br /> honour your request to stay longer or <br /> arrive sooner, however, please keep in <br /> mind that this is not always guaranteed <br /> during peak periods. <br /><br />If you wish to have maximum flexibility<br />with arrival and departure time, please<br />select the All Day option.`,
                  placement: 'bottom',
                  html: true,
                  popperOptions: {
                    modifiers: {
                      arrow: {
                        enabled: false,
                      },
                    },
                  },
                }"
              >
                <NuxtImg
                  loading="lazy"
                  :src="`/img/common/img_icon-info-round${
                    outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
                  }.svg`"
                  class="img-fluid mr-2"
                  alt="info"
                />
                <h6 class="mb-2 text-secondary">About Session Duration</h6>
              </button>
            </div>

            <div class="ab-body">
              <div class="row mb-3">
                <div class="col-md-6 col-left d-md-block d-none">
                  <AntiRatioImage
                    v-if="data.category.img || data.category.image_url"
                    :src="data.category.img || data.category.image_url"
                    class-name="img-fluid"
                    alt="Image"
                    ratio=" r-4-3"
                    class="img-fluid mb-4 mb-md-0"
                  />
                </div>
                <div class="col-md-6 col-right">
                  <p class="text-muted-reservation text-uppercase mb-0">
                    {{ data?.category?.table_section?.name }}
                  </p>
                  <h4 class="text-uppercase">
                    {{ data?.name }}
                  </h4>
                  <ul
                    class="list-benefit-reservation"
                    :class="showMore ? 'expand' : ''"
                  >
                    <li class="title-benefit-item mb-2">
                      Up to {{ data?.category?.maximum_capacity }} People
                    </li>

                    <li
                      v-if="data?.category?.benefits?.length > 0"
                      v-for="(item, i) in data?.category?.benefits"
                      class="benefit-item"
                      :key="i"
                    >
                      {{ item }}
                    </li>
                  </ul>
                  <div
                    v-if="data?.category?.benefits?.length > 3"
                    class="d-flex d-md-none justify-content-center"
                  >
                    <AntiButton
                      variant="link"
                      class="text-dark"
                      @click="handleShowMore"
                    >
                      {{ showMore ? "View Less" : "View More" }}
                      <i :class="`air ai-angle-${showMore ? 'up' : 'down'}`" />
                    </AntiButton>
                  </div>
                </div>
              </div>

              <h5
                v-if="data.prices.length > 0"
                class="text-secondary text-uppercase"
              >
                Choose Time Slot
              </h5>
            </div>
            <ul class="type-list">
              <!-- <li v-if="walkIndData" class="type-item type-walk-in">
                <div class="type-col-left">
                  <span class="label">{{ walkIndData.group.name }}</span>
                  <span class="time">BASED ON AVAILABILITY</span>
                </div>
                <div class="type-col-right">
                  <h6 class="text-secondary mb-0">FREE MC</h6>
                  <span class="price">
                    {{ currencyConverter(walkIndData.price, store.currency) }}
                  </span>
                </div>
              </li> -->
              <li
                v-for="(item, i) in data.prices"
                class="type-item"
                :class="[
                  item.status !== TABLE_MAP_STATUS.Available ||
                  data?.reservation_available == false
                    ? 'disabled'
                    : '',
                  data?.category?.announcement ? 'disabled' : '',
                  item?.is_reserved ? '' : 'disabled',
                ]"
                :style="{
                  borderColor: item.group.border_color || item?.group?.color,
                  backgroundColor: item?.group?.background_color,
                  borderColor: item.border_color || item?.color,
                  backgroundColor: item?.background_color,
                }"
                @click="
                  () => {
                    if (
                      item.status === TABLE_MAP_STATUS.Available &&
                      !data?.category?.announcement &&
                      item?.is_reserved
                    )
                      handleSelect(item)
                  }
                "
                :key="i"
              >
                <div class="type-col-left">
                  <span class="label text-gray-400__dart">{{
                    item?.name
                  }}</span>
                  <span
                    v-if="item?.start_time && item?.end_time"
                    class="time text-gray-400__dart"
                  >
                    ({{ convertTo12HourFormat(item?.start_time) }} -
                    {{ convertTo12HourFormat(item?.end_time) }})
                  </span>
                  <span v-else> item?.description </span>
                </div>
                <div class="type-col-right">
                  <div>
                    <!-- color: var(--gray-400); -->
                    <div
                      v-if="item.minimum_cost <= 0"
                      class="container-free-mc"
                    >
                      <h6 class="mb-0 text-free-mc text-gray-400__dart">
                        FREE MC
                      </h6>
                      <span
                        v-show="item?.description"
                        class="text-before-5pm text-gray-400__dart"
                        >{{ item?.description }}</span
                      >
                    </div>
                    <h6
                      v-else
                      class="price mb-0"
                      :style="{
                        color: item?.group?.text_color || item?.group?.color,
                        color: item?.text_color || item?.color,
                      }"
                    >
                      {{ currencyConverter(item.price, store.currency) }}
                    </h6>
                    <h6
                      v-if="item.discount > 0"
                      class="price-before text-muted mb-0"
                    >
                      {{
                        currencyConverter(
                          item.discount + item.price,
                          store.currency
                        )
                      }}
                    </h6>
                  </div>
                  <span v-if="item?.is_reserved" class="pl-2">
                    <i
                      class="ail ai-angle-right icon-angle text-gray-400__dart"
                    />
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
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
