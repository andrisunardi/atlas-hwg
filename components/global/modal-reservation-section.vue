<script setup lang="ts">
import { VueFinalModal, useModal } from "vue-final-modal"

import ModalTable from "@/components/global/modal-reservation-table.vue"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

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
        <p>
          Pick your spot and entry time for when you’ll enjoy the view and
          party.
        </p>
        <ul class="section-list">
          <li
            v-for="(item, i) in sectionList"
            :class="['section-item', item.value === 'all' ? 'active' : '']"
            :key="i"
          >
            {{ item.text }}
          </li>
        </ul>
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
