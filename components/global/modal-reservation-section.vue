<script setup lang="ts">
import dayjs from "dayjs"
import { VueFinalModal, useModal } from "vue-final-modal"

import ModalAge from "@/components/global/modal-reservation-age.vue"
import ModalSpot from "@/components/global/modal-reservation-spot.vue"
import ModalSectionPreview from "@/components/global/modal-reservation-section-preview.vue"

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
const selectSection = ref<SectionList>({ value: null, text: null })

const { open: openAge, close: closeAge } = useModal({
  component: ModalAge,
  attrs: computed(() => {
    return {
      onClose() {
        closeAge()
      },
      onConfirm() {
        closeAge()
        openSpot()
      },
    }
  }),
})

const tempTable = ref({})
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

// const selectedPreview = ref({})
// const { open: openPreview, close: closePreview } = useModal({
//   component: ModalSectionPreview,
//   attrs: computed(() => {
//     return {
//       data: selectedPreview.value,
//       onClose() {
//         closePreview()
//       },
//       onConfirm(category: any, selectedPrice: any) {
//         const selectedData = {
//           ...category,
//           selectedPrice,
//         }
//         store.clickSection(selectedData)
//         store.clickSpot({})
//         closePreview()
//         emit("confirm")
//       },
//     }
//   }),
// })

const currentLayout = computed(() =>
  MapLayout.fromJson(
    store.getLayout.layout.find((x) => x.id === selectSection.value.value)
  )
)

const getDate = store?.selectedDate?.date
  ? dayjs(store.selectedDate.date).format("YYYY-MM-DD")
  : dayjs().format("YYYY-MM-DD")

const handleSelectSection = (data: any) => {
  console.log("data", data)
  tempTable.value = data
  if (data.with_kids) openSpot()
  else openAge()
}

const chooseTable = (table: any) => {
  if (table.action === 2) {
    selectSection.value = store.getLayout.listTab[table.tableId]
  } else if (table.status === 1) {
    tempTable.value = table.data
    if (table.data.with_kids) openSpot()
    else openAge()
  }
}

const handleMapping = () => {
  const layoutMapping = currentLayout.value.maps
  layoutMapping.forEach((item) => {
    const dataMapping = store.tablesCard.find((x) => x.id === item.tableId)
    item.status =
      store?.selectedSection?.tableId === item.tableId
        ? TABLE_MAP_STATUS.Choosen
        : TABLE_MAP_STATUS.Reservation
    item.data = dataMapping
  })
}

onMounted(async () => {
  isLoading.value = true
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
    isLoading.value = true
    await store.getTableCardList(
      outlet_id.value,
      selectSection.value.value,
      getDate
    )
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
          <!-- <div class="filter-wrapper">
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
          </div> -->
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
                class="col-6 col-lg-3"
                :key="i"
              >
                <div class="mb-3 mx-1">
                  <CardSection :data="item" @select="handleSelectSection" />
                </div>
              </div>
            </div>
          </div>
          <div v-if="viewType === 'map'" class="position-relative">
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
