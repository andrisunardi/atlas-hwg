<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const statusList = [
  {
    title: "On Hold",
    type: "on-hold",
  },
  {
    title: "Sold Out",
    type: "sold-out",
  },
  {
    title: "Selected",
    type: "selected",
  },
]
</script>

<template>
  <VueFinalModal
    class="modal-reservation modal-second"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-table py-0 modal-lg">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="choose-table row row-0">
        <div class="col-md-6 col-left">
          <div class="table-selected-info">
            <div class="position-relative">
              <h6 class="text-uppercase mb-0">Mid Section</h6>
              <h2 class="text-uppercase">REGULAR B</h2>
              <div class="package-detail">
                <div class="row row-0">
                  <div class="col-md-12 mb-2">
                    <div class="d-flex align-items-start">
                      <NuxtImg
                        loading="lazy"
                        src="/img/reservation/img_reservation-money.svg"
                        class="img-fluid pr-2"
                        alt="money"
                      />
                      <div>
                        <p class="mb-0">Start from IDR4.000.000</p>
                        <p class="mb-0 font-size-12px">
                          *Minimum charge/spending
                        </p>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-12">
                    <div class="d-flex align-items-start">
                      <NuxtImg
                        loading="lazy"
                        src="/img/reservation/img_reservation-people.svg"
                        class="img-fluid pr-2"
                        alt="people"
                      />
                      <div>
                        <p class="mb-0">4 people</p>
                        <p class="mb-0 font-size-12px">
                          Up to 2 extra seat available (+IDR 250,000 each)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-right py-4">
          <h2 class="h1 table-title mb-3">Choose Table</h2>
          <div class="table-status mb-3">
            <div v-for="(item, i) in statusList" class="status-item" :key="i">
              <div :class="['color', item.type]" />
              {{ item.title }}
            </div>
          </div>
          <div class="table-list row row-1 mb-5">
            <div
              v-for="(item, i) in [...Array(20)]"
              class="col-3 mb-2"
              :key="i"
            >
              <div
                :class="[
                  'table-item',
                  i === 4 ? 'sold-out' : '',
                  i === 10 ? 'on-hold' : '',
                  i === 17 ? 'selected' : '',
                ]"
              >
                MS{{ i + 1 }}
              </div>
            </div>
          </div>
          <AntiButton variant="primary" class-name="btn-block">
            Choose Table
          </AntiButton>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
