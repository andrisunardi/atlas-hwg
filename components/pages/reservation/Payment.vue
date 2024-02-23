<script setup>
import ReservationStep from "@/components/global/reservation-step.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import dayjs from "dayjs"

const [target, anim] = useScrollAnim()

const router = useRouter()
const store = useReservation()
const paymentInfo = store.paymentInfo

const payNow = () => {
  window.open(paymentInfo.invoice_url, "_blank")
}

const verifyPayment = async () => {
  const verifyInfo = await store.handleVerifyPayment(paymentInfo.id)

  console.log("verifyInfo", verifyInfo)
  if (verifyInfo.payment.status === 2)
    router.push(
      `/beach-club/reservation/success?reservation_id=${verifyInfo.payment.id}`
    )
  else window.location.reload()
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
          <ReservationStep :active="2" :class="['d-none d-md-flex', anim(4)]" />
        </div>
      </div>
      <div class="row">
        <div class="col-lg-6 position-relative">
          <div :class="['payment-wrapper', anim(5)]">
            <div class="row">
              <div class="col-md-6">
                <h5 class="text-uppercase">TOTAL TO PAY</h5>
                <h2 class="text-uppercase">
                  {{ currencyConverter(paymentInfo.amount, store.currency) }}
                </h2>
              </div>
            </div>
            <div class="verification-wrapper mb-3">
              <p :class="[anim(3)]" class="mb-0">
                Finish your payment before
                <span class="text-danger font-weight-bold">
                  {{
                    dayjs(paymentInfo.expired_at).format("DD MMM YYYY, hh:mm")
                  }}
                  <!-- 20 Nov 2023, 20:00 -->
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
            <AntiButton
              variant="link"
              class-name="btn-block"
              @click="verifyPayment"
            >
              Verify Your Payment
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
