<script setup lang="ts">
import dayjs from "dayjs"
import { VueFinalModal, useModal } from "vue-final-modal"

import { MapLayout } from "@/models/MapLayout"
import { TableMap } from "@/models/TableMap"

import { TableSection, TABLE_MAP_STATUS } from "@/utils/types/Reservation"
import ModalView from "./modal-experience.vue"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const colorList = [
  {
    color: "hold",
    text: "On Hold",
  },
  {
    color: "danger",
    text: "Sold Out",
  },
  {
    color: "secondary",
    text: "Walk-In Only",
  },
  {
    color: "selected",
    text: "Selected",
  },
]

const getTableData = ref({})
const { open: openView, close } = useModal({
  component: ModalView,
  attrs: computed(() => {
    return {
      onConfirm() {
        emit("confirm")
        store.clickSpot(getTableData.value)
        close()
      },
      onClose() {
        close()
      },
    }
  }),
})

const outlet_id = useCookie<number>("outlet_id")
const store = useReservation()
const _section = useSection()

const isLoading = ref(false)
const selectSection = ref<TableSection>(store.selectedSection.table_section)

const currentLayoutCategory = ref<TableMap | null>(null)
const currentLayout = MapLayout.fromJson(
  store.getLayout.layout[selectSection.value.id]
)

const getDate = store.selectedDate.date
  ? dayjs(store.selectedDate.date).format("YYYY-MM-DD")
  : dayjs().format("YYYY-MM-DD")

const chooseTable = async (table: any) => {
  const getDetail = await store.getTableView(table.table.id)
  const tableViewDetail = getDetail.category.atlas_table
  console.log("getDetail", getDetail)
  _section.clickSection({
    id: tableViewDetail.id,
    title: tableViewDetail.name,
    description: tableViewDetail.description,
    price: tableViewDetail.price,
    capacity: tableViewDetail.capacity,
    numberPeople: tableViewDetail.max_capacity,
    inclusions: tableViewDetail.inclusions,
    img: tableViewDetail.image_url,
  })
  openView()
  getTableData.value = table.table
  // store.clickSpot(table.table)

  // emit("confirm")
}

const handleMapping = () => {
  const getLayout = currentLayout.maps.find(
    (x) => x.tableId === store.selectedSection.id
  )

  const filterLayout = getLayout?.tableList?.map((x) => TableMap.fromJson(x))
  filterLayout.forEach((item) => {
    const dataMapping = store.tables.find((x) => x.id === item.tableId)

    const checkStatus =
      store.selectedSpot?.id === item.tableId
        ? TABLE_MAP_STATUS.Choosen
        : dataMapping?.status

    item.table = dataMapping
    // item.status = dataMapping?.status
    item.status = checkStatus
  })

  currentLayoutCategory.value = filterLayout
}

onMounted(async () => {
  isLoading.value = true
  await store.getTableMapList(
    outlet_id.value,
    getDate,
    store.selectedSection.selectedPrice.group.id,
    store.selectedSection.id
  )
  handleMapping()
  isLoading.value = false
})

watch(
  () => selectSection.value.id,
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
        <h2 class="h1 modal-title mb-3">Choose Your Spot</h2>
        <div class="color-list">
          <div v-for="(item, i) in colorList" class="color-item" :key="i">
            <div :class="['color-sample', item.color]" />
            <p class="mb-0">{{ item.text }}</p>
          </div>
        </div>
      </div>
      <div class="container">
        <div v-if="!isLoading" class="position-relative">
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
