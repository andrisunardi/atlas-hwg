<script setup lang="ts">
import dayjs from "dayjs"
import { VueFinalModal } from "vue-final-modal"

import { MapLayout } from "@/models/MapLayout"
import { SectionList, TABLE_MAP_STATUS } from "@/utils/types/Reservation"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const outlet_id = useCookie<number>("outlet_id")
const store = useReservation()

console.log("store", store.selectedSection)

const isLoading = ref(false)
const selectSection = ref<SectionList>(store.selectedSection.sectionName)

const currentLayout = computed(() =>
  MapLayout.fromJson(store.getDetailLayout[selectSection.value.value])
)

const getDate = store.selectedDate.date
  ? dayjs(store.selectedDate.date).format("YYYY-MM-DD")
  : dayjs().format("YYYY-MM-DD")

const chooseTable = (table: any) => {
  // if (table.action === 2) {
  //   selectSection.value = store.getDetailLayout[table.tableId]
  // } else if (table.status === 1) {
  //   table.status = TABLE_MAP_STATUS.Choosen
  //   // store.clickSection(table)
  //   emit("Select", table)
  // }
}

const handleMapping = () => {
  const layoutMapping = currentLayout.value.maps
  layoutMapping.forEach((item) => {
    const dataMapping = store.tables.find((x) => x.id === item.tableId)
    item.table = dataMapping
    item.status = dataMapping?.status
  })
}

onMounted(async () => {
  isLoading.value = true
  await store.getTableMapList(outlet_id.value, getDate)
  handleMapping()
  isLoading.value = false
})

watch(
  () => selectSection.value.value,
  async () => {
    handleMapping()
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
        <h2 class="h1 modal-title">Choose Your Spot</h2>
      </div>
      <div class="container h-100">
        <div
          v-if="!isLoading"
          class="map-body position-relative overflow-hidden"
        >
          <ReservationMapSpot
            :layout="currentLayout"
            @choose-table="chooseTable"
          />
        </div>
        <div v-if="isLoading" class="container position-relative h-75">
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
