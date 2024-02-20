<script setup lang="ts">
import dayjs from "dayjs"
import { VueFinalModal, useModal } from "vue-final-modal"

import ModalAge from "@/components/global/modal-reservation-age.vue"

import { MapLayout } from "@/models/MapLayout"

import { SectionList, TABLE_MAP_STATUS } from "@/utils/types/Reservation"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const outlet_id = useCookie<number>("outlet_id")
const store = useReservation()

const isLoading = ref(false)
const openFilter = ref(false)
const viewType = ref("card")
const selectSection = ref<SectionList>({ value: 0, text: "All Section" })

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

const currentLayout = computed(() =>
  MapLayout.fromJson(store.getLayout.layout[selectSection.value.value])
)

const getDate = store?.selectedDate?.date
  ? dayjs(store.selectedDate.date).format("YYYY-MM-DD")
  : dayjs().format("YYYY-MM-DD")

const handleEmptyFunc = () => {}

const chooseTable = (table: any) => {
  if (table.action === 2) {
    selectSection.value = store.getLayout.listTab[table.tableId]
  } else if (table.status === 1) {
    table.status = TABLE_MAP_STATUS.Choosen
    emit("Select", table)
  }
}

const handleMapping = () => {
  const layoutMapping = currentLayout.value.maps
  layoutMapping.forEach((item) => {
    const dataMapping = store.tables.find((x) => x.id === item.tableId)
    item.table = dataMapping
    item.status =
      store?.selectedSection?.tableId === item.tableId
        ? TABLE_MAP_STATUS.Choosen
        : dataMapping?.status
    item.layout = selectSection.value
  })
}

const priceClass = (name: string) => {
  if (name === "All Day") return "all-day"
  else if (name === "First Seating") return "first-half"
  else if (name === "Second Seating") return "second-half"
  else return ""
}

onMounted(async () => {
  await store.getTableMapList(outlet_id.value, getDate)
  await store.getTableSection(outlet_id.value)
  await store.getTableCardList(
    outlet_id.value,
    store.tableSection[0].value,
    getDate
  )

  selectSection.value = store.tableSection[0]
  handleMapping()
})

watch(
  () => selectSection.value.value,
  async () => {
    handleMapping()
    await store.getTableCardList(
      outlet_id.value,
      selectSection.value.value,
      getDate
    )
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
            v-for="(item, i) in store.getLayout.listTab"
            :class="[
              'section-item',
              item.value === selectSection.value ? 'active' : '',
            ]"
            @click="
              () => {
                selectSection = item
                isLoading = true
              }
            "
            :key="i"
          >
            {{ item.text }}
          </li>
        </ul>
        <div v-if="store.getLayout.listTab.length > 0 && !isLoading">
          <div v-if="viewType === 'card'" class="section-body">
            <div class="row row-0">
              <div
                v-for="(item, i) in store.tablesCard"
                class="col-6 col-lg-4"
                :key="i"
              >
                <AntiCard
                  variant="basic"
                  class-name="card-section mb-3 mx-1"
                  :img="item.image_url"
                  :title="item.name"
                  title-class-name="h5"
                  @click="handleEmptyFunc"
                >
                  <div class="people-info">
                    <img
                      src="/img/common/img_icon-people.svg"
                      class="img-fluid"
                      alt="people"
                    />
                    <p class="mb-0">Up to {{ item.maximum_capacity }} People</p>
                  </div>
                  <ul class="type-list">
                    <li
                      v-for="(item2, j) in item.prices"
                      class="type-item all-day"
                      :class="priceClass(item2.group.name)"
                      @click="openTable"
                      :key="j"
                    >
                      <div class="type-col-left">
                        <span class="label">{{ item2.group.name }}</span>
                        <span class="time">
                          ({{ convertTo12HourFormat(item2.group.start_time) }} -
                          {{ convertTo12HourFormat(item2.group.start_time) }})
                        </span>
                      </div>
                      <div class="type-col-right">
                        <span class="price">
                          {{ item2.price }}
                          <!-- {{ currencyConverter(item2.price, store.currency) }} -->
                        </span>
                      </div>
                    </li>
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
