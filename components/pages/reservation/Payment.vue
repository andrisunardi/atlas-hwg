<script setup>
import dayjs from "dayjs"

import ReservationStep from "@/components/global/reservation-step.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { dataLayer } from "@/utils/Utils"

const [target, anim] = useScrollAnim()

const router = useRouter()
const store = useReservation()
const paymentInfo = store.paymentInfo
const alreadyPayed = ref(false)
let intervalId

const payNow = () => {
  dataLayer({
    event: "click_payment",
    total_to_pay: currencyConverter(paymentInfo.amount, store.currency),
  })
  // meta
  dataLayer({
    event: "click_payment_477594907087579",
    meta_event: "Click Payment",
  })
  // tiktok
  dataLayer({
    event: "click_payment_7246300868616716289",
    tiktok_trigger_event: "click_payment",
  })
  window.location.href = paymentInfo.invoice_url
}

const verifyPayment = async () => {
  const verifyInfo = await store.handleVerifyPayment(paymentInfo.id)

  if (verifyInfo.payment.status === 2) {
    alert("Payment Success!")
    alreadyPayed.value = true
    router.push("/beach-club/reservation")
  }
}

onMounted(() => {
  if (!paymentInfo.id) router.push("/beach-club/reservation")
  intervalId = setInterval(() => {
    verifyPayment()
  }, 5000)
  return clearInterval(intervalId)
})

watchEffect(() => {
  if (alreadyPayed.value) {
    clearInterval(intervalId)
  }
})
</script>

<template>
  <section class="sc-purchase-landing sc-purchase-confirm" ref="target">
    <ReservationStep :active="2" :class="['d-md-none', anim(1)]" />
    <div class="container pt-md-6 pt-4">
      <div class="row">
        <div class="col-lg-6">
          <h1 :class="['purchase-title', anim(2)]">PAYMENT</h1>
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
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
