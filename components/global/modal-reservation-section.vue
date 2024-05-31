<script setup lang="ts">
import moment from "moment-timezone"
import { VueFinalModal, useModal } from "vue-final-modal"

import { Swiper, SwiperSlide } from "swiper/vue"
import { FreeMode } from "swiper/modules"
import "swiper/css"

import ModalAge from "@/components/global/modal-reservation-age.vue"
import ModalSpot from "@/components/global/modal-reservation-spot.vue"
import ModalTime from "./modal-reservation-table-time.vue"

import { MapLayout } from "@/models/MapLayout"

import { SectionList, TABLE_MAP_STATUS } from "@/utils/types/Reservation"
import { dataLayer } from "@/utils/Utils"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const router = useRouter()
const route = useRoute()
const fromOuterPage = route.query.section

const outlet_id = useCookie<number>("outlet_id").value
const store = useReservation()

const isLoading = ref(false)
// const openFilter = ref(false)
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
      onClose() {
        getTableData.value = {}
        closeAge()
        router.push({
          query: {
            ck: "popup-choose-section",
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
            ck: "popup-choose-section",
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
        router.push({ query: {} })
        emit("confirm")
        store.clickSection(getTableData.value?.category)
        store.clickSpot(tempSpot.value)
        close()
      },
      onClose() {
        router.push({
          query: {
            ck: "popup-choose-section",
          },
        })
        close()
      },
    }
  }),
})

const currentLayout = computed(() =>
  MapLayout.fromJson(
    store.getLayout.tableLayout.find((x) => x.id === selectSection.value.value)
  )
)

const getDate = store?.selectedDate?.date
  ? moment(store.selectedDate.date).format("YYYY-MM-DD")
  : moment().format("YYYY-MM-DD")

const handleSelectSection = (data: any) => {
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
        ck: "popup-choose-section",
        ck3: "popup-choose-spot-time",
      },
    })
  } else {
    router.push({
      query: { ck: "popup-choose-section", ck2: "popup-age-confirmation" },
    })
    openAge()
  }
}

const chooseTable = async (table: any) => {
  if (table.action === 2) {
    router.push({
      query: {
        ck: `popup-choose-${table.area.replace(" ", "-").toLowerCase()}`,
      },
    })
    selectSection.value = store.getLayout.listTab[table.tableId]
  } else if (table.status === 1) {
    const getDetail = await store.getTableView(table.tableId, getDate)

    dataLayer({
      event: "choose_section",
      spot_visit: table.table.name,
      spot_list_term: "Map View",
    })

    tempSpot.value = table.table
    getTableData.value = getDetail
    if (table.table.category.with_kids) {
      router.push({
        query: {
          ck: "popup-choose-section",
          ck3: "popup-choose-spot-time",
        },
      })
      openTime()
    } else {
      router.push({
        query: { ck: "popup-choose-section", ck2: "popup-age-confirmation" },
      })
      openAge()
    }
  }
}

const handleMapping = () => {
  const layoutMapping = currentLayout.value.maps

  layoutMapping.forEach((item) => {
    const dataMapping = store.tables.find((x) => x.id === item.tableId)
    item.status =
      store?.selectedSpot?.id === item.tableId
        ? TABLE_MAP_STATUS.Choosen
        : dataMapping?.status
    item.table = dataMapping
  })
}

onMounted(async () => {
  if (fromOuterPage !== "selected") {
    isLoading.value = true

    if (selectSection.value.value !== 0) {
      await store.getTableMapList(
        outlet_id,
        getDate,
        undefined,
        selectSection.value.value
      )
    }

    await store.getTableCardList(outlet_id, selectSection.value.value, getDate)
    isLoading.value = false

    handleMapping()
  } else {
    handleSelectSection(store.tablesCard[0])
  }
})

watch(
  () => selectSection.value.value,
  async () => {
    if (fromOuterPage !== "selected") {
      isLoading.value = true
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
        <AntiButton variant="" class-name="p-1" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container border-bottom pb-3 mb-3">
        <h2 class="h1 modal-title">Choose Section</h2>
        <div class="d-lg-flex justify-content-between">
          <p>
            Pick your spot and entry time for when you’ll enjoy the view and
            party.
          </p>
        </div>
      </div>

      <div class="container">
        <swiper
          class="section-list pb-3"
          :space-between="10"
          slidesPerView="auto"
          :freeMode="true"
          :modules="[FreeMode]"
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
                  router.push({
                    query: {
                      ck: `popup-choose-${item.text
                        .replace(' ', '-')
                        .toLowerCase()}`,
                    },
                  })
                  selectSection = item
                }
              "
            >
              {{ item.text }}
            </div>
          </swiper-slide>
        </swiper>
        <!-- <ul v-if="fromOuterPage !== 'selected'" class="section-list pb-3">
          <li
            v-for="(item, i) in store.getLayout.listTab"
            :class="[
              'section-item',
              item.value === selectSection.value ? 'active' : '',
            ]"
            @click="
              () => {
                selectSection = item
              }
            "
            :key="i"
          >
            {{ item.text }}
          </li>
        </ul> -->
        <div v-if="store.getLayout.listTab.length > 0 && !isLoading">
          <div class="position-relative">
            <ReservationMapView
              :layout="currentLayout"
              @choose-table="chooseTable"
            />
          </div>
        </div>
      </div>
      <div
        v-if="store.getLayout.listTab.length <= 0 || isLoading"
        class="container position-relative h-75"
      >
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
