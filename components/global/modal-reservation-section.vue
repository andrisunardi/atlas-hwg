<script setup lang="ts">
import { VueFinalModal, useModal } from "vue-final-modal"

import ModalTable from "@/components/global/modal-reservation-table.vue"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const openFilter = ref(false)

const { open: openTable, close: closeTable } = useModal({
  component: ModalTable,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeTable()
      },
    }
  }),
})

const sectionList = [
  {
    value: "all",
    text: "All Section",
  },
  {
    value: "left-section",
    text: "Left Section",
  },
  {
    value: "mid-section",
    text: "Mid Section",
  },
  {
    value: "right-section",
    text: "Right Section",
  },
  {
    value: "sliding-pool",
    text: "Sliding Pool",
  },
  {
    value: "poolbar-section",
    text: "Poolbar Section",
  },
  {
    value: "vvip",
    text: "VVIP",
  },
  {
    value: "backstage",
    text: "Backstage",
  },
]
</script>

<template>
  <VueFinalModal
    class="modal-reservation"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-xl">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container">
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
              content: 'Tooltip here lorem.',
            }"
          >
            <img
              src="/img/common/img_icon-info-round.svg"
              class="img-fluid mr-2"
              alt="info"
            />
            <h6 class="mb-0 text-secondary">About Entry Time</h6>
          </button>
        </div>
        <ul class="section-list">
          <li
            v-for="(item, i) in sectionList"
            :class="['section-item', item.value === 'all' ? 'active' : '']"
            :key="i"
          >
            {{ item.text }}
          </li>
        </ul>
        <div class="filter-wrapper">
          <div class="filter-button" @click="openFilter = !openFilter">
            <h6>Filter <span class="filtered">(2)</span></h6>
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
        <div class="section-body">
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
                @click="openTable"
              >
                <div class="people-info">
                  <img
                    src="/img/common/img_icon-people.svg"
                    class="img-fluid"
                    alt="people"
                  />
                  <p class="mb-0">Perfect for 4 People</p>
                </div>
                <div class="all-day mb-2">
                  <p class="label">All Day</p>
                  <h6 class="mb-0">IDR8.500.000</h6>
                </div>
                <div class="row">
                  <div class="col-md-6">
                    <div class="per-time">
                      <p class="label mb-0">10AM - 5PM</p>
                      <h6 class="mb-0 font-size-14px">IDR4.000.000</h6>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="per-time">
                      <p class="label mb-0">10AM - 5PM</p>
                      <h6 class="mb-0 font-size-14px">IDR4.000.000</h6>
                    </div>
                  </div>
                </div>
              </AntiCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
