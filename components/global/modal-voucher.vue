<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "close"): void
}>()

const viewMore = ref(false)

const handleViewMore = () => {
  viewMore.value = !viewMore.value
}
</script>

<template>
  <VueFinalModal
    class="modal modal-voucher"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-lg w-100">
      <div class="voucher-header mb-4">
        <img src="/img/dummy/img_surf.jpg" class="img-fluid" alt="thumbnail" />
        <div class="position-relative w-100">
          <p class="mb-0 font-size-14px text-uppercase text-gray-400">
            Activity Voucher
          </p>
          <h2 class="text-uppercase h1 text-secondary">Surf Lessons</h2>
          <button class="btn btn-close" @click="emit('close')">
            <i class="ail ai-times" />
          </button>
        </div>
      </div>
      <div class="voucher-body mb-3">
        <h6 class="text-uppercase">Voucher Details</h6>
        <ol>
          <li v-for="(_, i) in [...Array(viewMore ? 10 : 3)]" :key="i">
            Validity Period:
            <ul>
              <li>
                This redeemable voucher for surfing lessons is valid from the
                date of purchase until the expiration date specified on the
                voucher itself.
              </li>
            </ul>
          </li>
        </ol>
        <div class="d-flex justify-content-center">
          <AntiButton variant="link" class="text-dark" @click="handleViewMore">
            {{ viewMore ? "View Less" : "View More" }}
            <i :class="`air ai-angle-${viewMore ? 'up' : 'down'}`" />
          </AntiButton>
        </div>
      </div>
      <div class="voucher-amount mb-4">
        <div>
          <p class="mb-0 text-gray-600">Amount of voucher</p>
        </div>
        <div class="d-flex gap-4">
          <AntiButton variant="outline-primary" class="px-3"> - </AntiButton>
          <div class="value-wrapper">
            <span>1</span>
          </div>
          <AntiButton variant="outline-primary" class="px-3"> + </AntiButton>
        </div>
      </div>
      <AntiButton variant="outline-primary" class-name="btn-block">
        Confirm
      </AntiButton>
    </div>
  </VueFinalModal>
</template>

<!-- 
<ol>
    <li>
      Validity Period:
      <ul>
        <li>
          This redeemable voucher for surfing lessons is valid from the
          date of purchase until the expiration date specified on the
          voucher itself.
        </li>
      </ul>
    </li>
    <li>
      Redemption:
      <ul>
        <li>
          The bearer of this voucher is entitled to redeem it for one
          surfing lesson session at the designated surf school or
          facility.
        </li>
      </ul>
    </li>
    <li>
      Booking:
      <ul>
        <li>
          Redemption of this voucher is subject to availability, and
          booking in advance is highly recommended.
        </li>
        <li>
          To book a surfing lesson session, the bearer must contact the
          surf school or facility directly, providing the voucher details
          and preferred dates.
        </li>
      </ul>
    </li>
    <li>
      Participant Requirements:
      <ul>
        <li>
          The bearer must meet any specified age, health, and skill
          requirements as determined by the surf school or facility.
        </li>
        <li>
          Participation may be subject to signing a liability waiver or
          providing other necessary documentation.
        </li>
      </ul>
    </li>
    <li>
      Cancellation and Rescheduling:
      <ul>
        <li>
          Cancellations or rescheduling of surfing lesson sessions must be
          made within the surf school or facility's specified time frame,
          as outlined in their policies.
        </li>
        <li>
          Failure to provide sufficient notice may result in the
          forfeiture of the voucher.
        </li>
      </ul>
    </li>
    <li>
      Weather Conditions:

      <ul>
        <li>
          Surfing lesson sessions are subject to suitable weather and sea
          conditions. In the event of unfavorable conditions, the surf
          school or facility may reschedule the session at their
          discretion.
        </li>
      </ul>
    </li>
    <li>
      Non-transferable:
      <ul>
        <li>
          This voucher is non-transferable and cannot be exchanged for
          cash or any other services.
        </li>
        <li>
          It can only be redeemed by the original bearer and may not be
          sold, bartered, or transferred in any form.
        </li>
      </ul>
    </li>
  </ol> -->
