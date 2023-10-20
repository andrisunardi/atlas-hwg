<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="close">
      <AntiButton variant="" @click="emit('confirm')">
        <i class="ail ai-times" />
      </AntiButton>
    </div>
    <div class="py-main h-vh-100">
      <div class="container h-100">
        <div class="row row-5 h-100">
          <div class="col-md-5 col-left">
            <AntiImage
              src="/img/offers/img_offers-banner1.jpg"
              alt="blue pearl"
            />
          </div>
          <div class="col-md-6 col-right">
            <h2 class="events-title mb-2">
              THE LOST <br />
              BLUE PEARL
            </h2>
            <div class="date-wrapper">
              <h4 class="date mb-0">VALID UNTIL 31 DECEMBER 2023</h4>
              <p class="place">Atlas Night Club</p>
            </div>
            <div class="body-wrapper">
              <div class="row mb-3">
                <div class="col-md-6">
                  <h6 class="label">Start from</h6>
                  <p class="mb-0">IDR1.000.000</p>
                </div>
                <div class="col-md-6">
                  <h6 class="label">Perfect for</h6>
                  <p class="mb-0">2 People</p>
                </div>
              </div>
              <p>Pre-order your floating feast now for IDR500K off!</p>
              <h6 class="text-muted text-uppercase">Terms & Conditions</h6>
              <ol class="pl-4">
                <li>Orders must be placed in advance.</li>
                <li>
                  Default package will be for 2 pax for IDR 1,000,000 nett.
                </li>
                <li>Additional package is available for IDR 750,000 nett.</li>
                <li>
                  Pre-order at least 30 days before your visit to get 500K off.
                </li>
                <li>
                  Floating feast will be delivered to your table at requested
                  time.
                </li>
              </ol>
              <AntiButton variant="primary" class="btn-block">
                Book Now
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
