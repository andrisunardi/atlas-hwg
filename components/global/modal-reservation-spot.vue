<script setup lang="ts">
import dayjs from "dayjs"
import { VueFinalModal } from "vue-final-modal"

import { MapLayout } from "@/models/MapLayout"
import { TableMap } from "@/models/TableMap"

import { SectionList } from "@/utils/types/Reservation"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const outlet_id = useCookie<number>("outlet_id")
const store = useReservation()

const isLoading = ref(false)
const selectSection = ref<SectionList>(store.selectedSection.sectionName)

const currentLayoutCategory = ref<TableMap | null>(null)
const currentLayout = MapLayout.fromJson(
  store.getLayout.layout[selectSection.value.value]
)

const getDate = store.selectedDate.date
  ? dayjs(store.selectedDate.date).format("YYYY-MM-DD")
  : dayjs().format("YYYY-MM-DD")

const chooseTable = (table: any) => {
  store.clickSpot(table.table)
  emit("confirm")
}

const handleMapping = () => {
  const getLayout = currentLayout.maps.find(
    (x) => x.tableId === store.selectedSection.id
  )

  const filterLayout = getLayout?.tableList?.map((x) => TableMap.fromJson(x))
  filterLayout.forEach((item) => {
    const dataMapping = store.tables.find((x) => x.id === item.tableId)
    item.table = dataMapping
    item.status = dataMapping?.status
  })

  currentLayoutCategory.value = filterLayout
}

onMounted(async () => {
  isLoading.value = true
  await store.getTableMapList(
    outlet_id.value,
    getDate,
    store.selectedSection.selectedPrice.group.id
  )
  handleMapping()
  isLoading.value = false
})

watch(
  () => selectSection.value.value,
  async () => {
    handleMapping()
  }
)

console.log("store.selectedSection", store.selectedSection)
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
        <h2 class="h1 modal-title">Choose Your Spot</h2>
      </div>
      <div class="container">
        <div
          v-if="!isLoading"
          class="map-body position-relative overflow-hidden"
        >
          <ReservationMapSpot
            :layout="currentLayoutCategory"
            :background="currentLayout.background"
            :ratio="currentLayout.ratio"
            @choose-table="chooseTable"
          />
        </div>
        <div v-if="isLoading" class="container position-relative h-vh-75">
          <div class="atlas-loading">
            <img
              src="/img/navbar/img_navbar-primary.svg"
              class="img-fluid img-loading"
              alt="logo"
            />
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
