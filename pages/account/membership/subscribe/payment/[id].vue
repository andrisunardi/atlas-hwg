<script setup>
import dayjs from "dayjs"

import ReservationStep from "@/components/global/reservation-step.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { dataLayer } from "@/utils/Utils"
import { RESERVATION_STATUS } from "@/utils/types/Reservation"

definePageMeta({
  layout: "reservation",
})

const [target, anim] = useScrollAnim()

const route = useRoute()
const _membership = useMembership()
const { payment } = await _membership.handleStatusPayment(route.params.id)

if ((await payment.status) === RESERVATION_STATUS.Confirmed) {
  await navigateTo("/account/membership")
}

const payNow = () => {
  window.location.href = payment.invoice_url
}
</script>

<template>
  <section class="sc-reservation-landing sc-reservation-confirm" ref="target">
    <ReservationStep :active="2" :class="['d-md-none', anim(1)]" />
    <div class="container">
      <div class="row">
        <div class="col-lg-6">
          <h1 :class="['reservation-title', anim(2)]">PAYMENT</h1>
        </div>
        <div class="col-lg-6 position-relative">
          <ReservationStep
            :active="2"
            :class="[
              'd-md-inline-flex justify-content-end float-right d-none',
              anim(4),
            ]"
          />
        </div>
      </div>
      <div class="row">
        <div class="col-lg-6 position-relative">
          <div :class="['payment-wrapper', anim(5)]">
            <div class="row">
              <div class="col-md-6">
                <h5 class="text-uppercase">TOTAL TO PAY</h5>
                <h2 v-if="payment.amount" class="text-uppercase">
                  IDR{{ formatPrice(payment.amount) }}
                </h2>
              </div>
            </div>
            <div class="verification-wrapper mb-3">
              <p :class="[anim(3)]" class="mb-0">
                Finish your payment before
                <span class="text-danger font-weight-bold">
                  {{ dayjs(payment.expired_at).format("DD MMM YYYY, hh:mm") }}
                </span>
              </p>
            </div>
            <AntiButton
              variant="primary"
              class-name="btn-block mb-3"
              @click="payNow"
            >
              Pay Now
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
