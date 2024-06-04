<script setup lang="ts">
import moment from "moment-timezone"
import { VueFinalModal, useModal } from "vue-final-modal"

import { MapLayout } from "@/models/MapLayout"
import { TableMap } from "@/models/TableMap"

import { TABLE_MAP_STATUS } from "@/utils/types/Reservation"
import ModalTime from "./modal-reservation-table-time.vue"
import { dataLayer } from "@/utils/Utils"

const emit = defineEmits<{
  (e: "confirm"): void
  (e: "select"): void
}>()

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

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

const selectedTable = ref({})
const getTableData = ref({})
const { open: openTime, close } = useModal({
  component: ModalTime,
  attrs: computed(() => {
    return {
      data: getTableData.value,
      onConfirm() {
        emit("select")
        store.clickSpot(selectedTable.value)
        close()
      },
      onClose() {
        close()
      },
    }
  }),
})

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")
const outlet_id = isSuperClub ? NIGHT_CLUB_OUTLET_ID : BEACH_CLUB_OUTLET_ID

const store = useReservation()

const isLoading = ref(false)

const currentLayoutCategory = ref<TableMap | null>(null)
const currentLayout = MapLayout.fromJson(
  store.getLayout.layout.find((x) => x.id === data.table_section?.id)
)

const getDate = store.selectedDate.date
  ? moment(store.selectedDate.date).format("YYYY-MM-DD")
  : moment().format("YYYY-MM-DD")

const chooseTable = async (table: any) => {
  console.log("wew??")

  const getDetail = await store.getTableView(table.table.id, getDate)
  if (
    table.status === TABLE_MAP_STATUS.Reservation ||
    table.status === TABLE_MAP_STATUS.Choosen
  ) {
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
    selectedTable.value = table.table
    getTableData.value = getDetail
    openTime()
  }
  // const tableViewDetail = getDetail.category.atlas_table
  // store.clickSpot(table.table)

  // emit("confirm")
}

const handleMapping = () => {
  const getLayout = currentLayout.maps.find((x) => x.tableId === data.id)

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
  await store.getTableMapList(outlet_id, getDate, data.id, undefined)
  handleMapping()
  isLoading.value = false
})

watch(
  () => data.id,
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
