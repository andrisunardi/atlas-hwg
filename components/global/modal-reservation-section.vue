<script setup lang="ts">
import { VueFinalModal, useModal } from "vue-final-modal"
import dayjs from "dayjs"

import ModalAge from "@/components/global/modal-reservation-age.vue"
import mapList from "@/utils/layout/production"

import { MapLayout } from "@/models/MapLayout"
import { TableMap } from "~~/models/TableMap"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const openFilter = ref(false)
const viewType = ref("card")

const handleEmptyFunc = () => {}

const sectionList = [
  {
    value: 0,
    text: "All Section",
  },
  {
    value: 1,
    text: "Left Section",
  },
  {
    value: 2,
    text: "Mid Section",
  },
  {
    value: 3,
    text: "Backstage",
  },
  {
    value: 4,
    text: "VVIP",
  },
  {
    value: 5,
    text: "Right Section",
  },
  {
    value: 7,
    text: "Sliding Pool",
  },
  {
    value: 8,
    text: "Poolbar Section",
  },
]

const store = useReservation()

const { open: openTable, close: closeTable } = useModal({
  component: ModalAge,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeTable()
      },
    }
  }),
})

const selectSection = ref(0)

const currentLayout = computed(() =>
  MapLayout.fromJson(mapList[selectSection.value])
)

const chooseTable = (table: TableMap) => {
  if (table.action === 2) {
    selectSection.value = table.tableId
  } else {
    table.status = TABLE_MAP_STATUS.Choosen
    console.log("table", table)
    store.clickSection(table)
    emit("confirm")
  }
}

const getDate = store.selectedDate.date
  ? dayjs(store.selectedDate.date).format("YYYY-MM-DD")
  : dayjs().format("YYYY-MM-DD")

const handleMapping = () => {
  const layoutMapping = currentLayout.value.maps
  layoutMapping.forEach((item) => {
    const dataMapping = store.tables.find((x) => x.id === item.tableId)
    item.table = dataMapping
    item.status =
      store.selectedSection.tableId === item.tableId
        ? TABLE_MAP_STATUS.Choosen
        : dataMapping?.status
    item.layout = selectSection.value
  })
}

onMounted(async () => {
  await store.getTable(BEACH_CLUB_OUTLET_ID, getDate)
  handleMapping()
})

watch(
  () => selectSection.value,
  async () => {
    if (selectSection.value !== 0) {
      handleMapping()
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
          <button
            class="btn d-flex p-0 mb-3"
            v-tooltip="{
              triggers: ['hover', 'click'],
              content:
                'There’s 1 hour grace period after finished time, for half day booking.',
            }"
          >
            <h6 class="mb-0 text-secondary">About Entry Time</h6>
            <img
              src="/img/common/img_icon-info-round.svg"
              class="img-fluid ml-2"
              alt="info"
            />
          </button>
        </div>
        <div class="d-md-flex justify-content-between align-items-center">
          <div class="view-section">
            <div
              class="view-item"
              :class="viewType === 'card' ? 'active' : ''"
              @click="viewType = 'card'"
            >
              <img
                src="/img/reservation/icon/card-view.svg"
                class="img-fluid mr-2"
                alt="info"
              />
              <h6 class="text-uppercase">Card View</h6>
            </div>
            <div
              class="view-item"
              :class="viewType === 'map' ? 'active' : ''"
              @click="viewType = 'map'"
            >
              <img
                src="/img/reservation/icon/map-view.svg"
                class="img-fluid mr-2"
                alt="info"
              />
              <h6 class="text-uppercase">Map View</h6>
            </div>
          </div>
          <div class="filter-wrapper">
            <div class="filter-button" @click="openFilter = !openFilter">
              <h6 class="mb-0">Filter <span class="filtered">(2)</span></h6>
            </div>
            <div :class="['filter-modal', openFilter ? 'open' : '']">
              <div class="filter-row">
                <div class="filter-col">
                  <h6 class="filter-tab">Guests</h6>
                  <label class="font-size-14px mb-1">ADULTS</label>
                  <div class="filter-list">
                    <div class="checkbox-wrapper">
                      <input
                        type="checkbox"
                        id="people"
                        name="people"
                        value="1-6"
                      />
                      <label for="people">1-6 people</label>
                    </div>
                    <div class="checkbox-wrapper">
                      <input
                        type="checkbox"
                        id="people"
                        name="people"
                        value="6-10"
                      />
                      <label for="people">6-10 people</label>
                    </div>
                    <div class="checkbox-wrapper">
                      <input
                        type="checkbox"
                        id="people"
                        name="people"
                        value="10+"
                      />
                      <label for="people">10+ people</label>
                    </div>
                  </div>
                  <label class="font-size-14px mb-1">KIDS</label>
                  <div class="filter-list">
                    <div class="checkbox-wrapper">
                      <input
                        type="checkbox"
                        id="kids"
                        name="kids"
                        value="no kids"
                      />
                      <label for="kids">No kids</label>
                    </div>
                    <div class="checkbox-wrapper">
                      <input
                        type="checkbox"
                        id="kids"
                        name="kids"
                        value="with kids"
                      />
                      <label for="kids">With kids</label>
                    </div>
                  </div>
                </div>
                <div class="filter-col">
                  <h6 class="filter-tab">Budget</h6>
                  <div class="form">
                    <input
                      class="field-budget"
                      type="text"
                      id="budget"
                      name="budget"
                      placeholder="Insert Budget"
                    />
                    <input type="range" min="0" max="100" />
                    <div class="range-input">
                      <div class="range-label">
                        <span>IDR 4,000,000</span>
                        <span>IDR 25,000,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container">
        <ul class="section-list">
          <li
            v-for="(item, i) in sectionList"
            :class="[
              'section-item',
              item.value === selectSection ? 'active' : '',
            ]"
            @click="() => (selectSection = item.value)"
            :key="i"
          >
            {{ item.text }}
          </li>
        </ul>
        <div v-if="viewType === 'card'" class="section-body">
          <div class="row row-0">
            <div
              v-for="(item, i) in [...Array(7)]"
              class="col-6 col-lg-4"
              :key="i"
            >
              <AntiCard
                variant="basic"
                class-name="card-section mb-3 mx-1"
                img="/img/reservation/img_reservation-section.jpg"
                title="Mid Section regular A"
                title-class-name="h5"
                @click="handleEmptyFunc"
              >
                <div class="people-info">
                  <img
                    src="/img/common/img_icon-people.svg"
                    class="img-fluid"
                    alt="people"
                  />
                  <p class="mb-0">Up to 4 People</p>
                </div>
                <ul class="type-list">
                  <div class="type-item all-day" @click="openTable">
                    <div class="type-col-left">
                      <span class="label">All Day</span>
                      <span class="time">(10AM - 2AM)</span>
                    </div>
                    <div class="type-col-right">
                      <span class="price"> IDR 8.500.000 </span>
                    </div>
                  </div>
                  <div class="type-item first-half">
                    <div class="type-col-left">
                      <span class="label">1st Half</span>
                      <span class="time">(10AM - 2AM)</span>
                    </div>
                    <div class="type-col-right">
                      <span class="price"> IDR 8.500.000 </span>
                    </div>
                  </div>
                  <div class="type-item second-half">
                    <div class="type-col-left">
                      <span class="label">2nd Half</span>
                      <span class="time">(10AM - 2AM)</span>
                    </div>
                    <div class="type-col-right">
                      <span class="price"> IDR 8.500.000 </span>
                    </div>
                  </div>
                </ul>
              </AntiCard>
            </div>
          </div>
        </div>
        <div
          v-if="viewType === 'map'"
          class="map-body position-relative overflow-hidden"
        >
          <ReservationMapView
            :layout="currentLayout"
            @choose-table="chooseTable"
          />
          <!-- <img
            src="/img/reservation/img_reservation-map.jpg"
            class="img-fluid"
            alt="Map dummy"
          /> -->
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
