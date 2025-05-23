<script setup lang="ts">
import moment from "moment-timezone"
import { VueFinalModal, useModal } from "vue-final-modal"

import { Swiper, SwiperSlide } from "swiper/vue"
import { Mousewheel, Navigation } from "swiper/modules"

import ModalAge from "@/components/global/modal-reservation-age.vue"
import ModalSpot from "@/components/global/modal-reservation-spot.vue"
import ModalTime from "./modal-reservation-table-time.vue"

import { MapLayout } from "@/models/MapLayout"

import { SectionList, TABLE_MAP_STATUS } from "@/utils/types/Reservation"
import { dataLayer } from "@/utils/Utils"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const colorList = [
  { color: "hold", text: "On Hold" },
  { color: "danger", text: "Sold Out" },
  // { color: "secondary", text: "Walk-In Only" },
  { color: "selected", text: "Selected" },
]

const router = useRouter()
const route = useRoute()
const isSuperClub = computed(() => route.path.includes("super-club"))

const outlet_id = isSuperClub.value
  ? NIGHT_CLUB_OUTLET_ID
  : BEACH_CLUB_OUTLET_ID

const store = useReservation()

const isLoading = ref(false)
const selectSection = ref<SectionList>({
  value:
    store?.selectedSection?.table_section?.id || store.tableSection[0].value,
  text:
    store?.selectedSection?.table_section?.name || store.tableSection[0].text,
})

const getTableData: any = ref({})
const tempTable = ref({})
const tempSpot = ref({})

const { open: openAge, close: closeAge } = useModal({
  component: ModalAge,
  attrs: computed(() => {
    return {
      data: getTableData.value,
      age: store?.selectedDate?.event?.age,
      onClose() {
        getTableData.value = {}
        closeAge()
        router.push({
          query: {
            ck: route.query.ck,
          },
        })
      },
      onConfirm() {
        closeAge()
        openSpot()
      },
      onOpentime() {
        router.push({
          query: {
            ck: route.query.ck,
            ck2: "popup-age-confirmation",
            ck3: "popup-choose-spot-time",
          },
        })
        closeAge()
        openTime()
      },
    }
  }),
})

const { open: openSpot, close: closeSpot } = useModal({
  component: ModalSpot,
  attrs: computed(() => {
    return {
      data: tempTable.value,
      onConfirm() {
        closeSpot()
      },
      onClose() {
        closeSpot()
      },
      onSelect() {
        store.clickSection(tempTable.value)
        closeSpot()
        emit("confirm")
      },
    }
  }),
})

const { open: openTime, close } = useModal({
  component: ModalTime,
  attrs: computed(() => {
    return {
      data: getTableData.value,
      onConfirm() {
        // store.fullscreenMode()
        router.push({ query: {} })
        emit("confirm")
        store.clickSection(getTableData.value?.category)
        store.clickSpot(tempSpot.value)
        close()
      },
      onClose() {
        router.push({
          query: {
            ck: route.query.ck,
          },
        })
        close()
      },
    }
  }),
})

const getLayout = store.getLayout.tableLayout

const currentLayout = computed(() =>
  MapLayout.fromJson(getLayout.find((x) => x.id === selectSection.value.value))
)

const getDate = store?.selectedDate?.date
  ? moment(store.selectedDate.date).format("YYYY-MM-DD")
  : moment().format("YYYY-MM-DD")

const chooseTable = async (table: any) => {
  console.log("table", table)
  if (table.action === 2) {
    router.push({
      query: {
        ck: `popup-choose-${table.area.replace(" ", "-").toLowerCase()}`,
      },
    })
    selectSection.value = store.getLayout.listTab.find(
      (x) => x.value === table.tableId
    )
  } else if (table.action === 3) {
    store.setOutletState(NIGHT_CLUB_OUTLET_ID)
    window.location.href = "/super-club/reservation?section=open"
  } else if (table.action === 4) {
    window.open("https://atlasbeachfest.com/news/atlas-pool-club", "_blank")
  } else if (table.status === 1) {
    isLoading.value = true
    const getDetail = await store.getTableView(table.tableId, getDate)

    dataLayer({
      event: "choose_spot",
      button_click: getDetail.name,
    })
    // meta
    dataLayer({
      event: "choose_spot_477594907087579",
      meta_event: "Choose_Spot",
    })
    // tiktok
    dataLayer({
      event: "choose_spot_7246300868616716289",
      tiktok_trigger_event: "choose_spot",
    })

    tempSpot.value = table.table
    getTableData.value = getDetail

    if (table.table.category.with_kids) {
      router.push({
        query: {
          ck: route.query.ck,
          ck3: "popup-choose-spot-time",
        },
      })
      openTime()
    } else {
      router.push({
        query: { ck: route.query.ck, ck2: "popup-age-confirmation" },
      })
      openAge()
    }

    isLoading.value = false
  }
}

const handleMapping = () => {
  currentLayout.value.maps.forEach((item) => {
    const dataMapping = store.tables.find((x) => x.id === item.tableId)
    item.status =
      store?.selectedSpot?.id === item.tableId
        ? TABLE_MAP_STATUS.Choosen
        : dataMapping?.status
    item.table = dataMapping
  })
}

onMounted(async () => {
  isLoading.value = true

  if (selectSection.value.value !== 0) {
    await store.getTableMapList(
      outlet_id,
      getDate,
      undefined,
      selectSection.value.value
    )
  }

  // await store.getTableCardList(outlet_id, selectSection.value.value, getDate)
  isLoading.value = false

  handleMapping()
})

watch(
  () => selectSection.value.value,
  async () => {
    isLoading.value = true
    if (outlet_id && selectSection.value.value && getDate)
      await store.getTableCardList(
        outlet_id,
        selectSection.value.value,
        getDate
      )

    if (selectSection.value.value !== 0) {
      await store.getTableMapList(
        outlet_id,
        getDate,
        undefined,
        selectSection.value.value
      )
    }

    handleMapping()
    isLoading.value = false
  }
)
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas modal-reservation"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper">
      <div class="close">
        <AntiButton variant="" class-name="p-0" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container border-bottom pb-3">
        <h2 class="h1 modal-title mb-2">Choose Section</h2>
        <div class="d-lg-flex justify-content-between">
          <p>
            Pick your spot and entry time for when you’ll enjoy the view and
            party.
          </p>
        </div>
        <div class="color-list">
          <div v-for="(item, i) in colorList" class="color-item" :key="i">
            <div :class="['color-sample', item.color]" />
            <p class="mb-0">{{ item.text }}</p>
          </div>
        </div>
      </div>

      <div class="container">
        <swiper
          class="section-list pb-3 tab-section"
          :space-between="10"
          slidesPerView="auto"
          :freeMode="true"
          :navigation="true"
          :mousewheel="{ forceToAxis: true }"
          :modules="[Navigation, Mousewheel]"
        >
          <swiper-slide
            v-for="item in store.getLayout.listTab"
            :style="`width: unset`"
            :key="item.value"
          >
            <div
              :class="[
                'section-item',
                item.value === selectSection.value ? 'active' : '',
              ]"
              @click="
                () => {
                  if (!isLoading) {
                    router.push({
                      query: {
                        ck: `popup-choose-${item.text
                          .replace(' ', '-')
                          .toLowerCase()}`,
                      },
                    })
                    selectSection = item
                  }
                }
              "
            >
              {{ item.text }}
            </div>
          </swiper-slide>
        </swiper>

        <ReservationMapView
          :layout="currentLayout"
          :isLoading="isLoading"
          @choose-table="chooseTable"
          @reset-map="
            () => {
              selectSection = store.getLayout.listTab[0]
            }
          "
        />
      </div>
      <!-- <div
        v-if="store.getLayout.listTab.length <= 0 || isLoading"
        class="container position-relative h-75"
      >
        <div class="atlas-loading">
          <NuxtImg loading="lazy"
            src="/img/navbar/img_navbar-primary.svg"
            class="img-fluid img-loading"
            alt="logo"
          />
        </div>
      </div> -->
    </div>
  </VueFinalModal>
</template>

<!-- const handleSelectSection = (data: any) => {
  tempTable.value = data
  dataLayer({
    event: "choose_section",
    spot_visit: data.name,
    spot_list_term: "Card View",
  })
  // meta
  dataLayer({
    event: "choose_section_477594907087579",
    meta_event: "choose_section",
  })
  // tiktok
  dataLayer({
    event: "choose_section_7246300868616716289",
    tiktok_trigger_event: "choose_section",
  })

  if (data.with_kids) {
    openSpot()
    router.push({
      query: {
        ck: route.query.ck,
        ck3: "popup-choose-spot-time",
      },
    })
  } else {
    router.push({
      query: { ck: route.query.ck, ck2: "popup-age-confirmation" },
    })
    openAge()
  }
} -->
