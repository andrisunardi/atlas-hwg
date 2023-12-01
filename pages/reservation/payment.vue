<script setup>
import ReservationStep from "@/components/global/reservation-step.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"

definePageMeta({
  layout: "reservation",
})

const [target, anim] = useScrollAnim()

const payList = [
  {
    text: "ATM",
    value: "atm",
  },
  {
    text: "M-Banking",
    value: "m-banking",
  },
  {
    text: "Internet Banking",
    value: "internet-banking",
  },
]

const copyFunc = async () => {
  try {
    await navigator.clipboard.writeText("12345678901234567890")
    useNuxtApp().$toast["success"]("<b>VA number has been copied!</b>")
  } catch ($e) {
    alert("Cannot copy")
  }
}
</script>

<template>
  <div>
    <section class="sc-reservation-landing sc-reservation-confirm" ref="target">
      <ReservationStep :active="2" :class="['d-md-none', anim(1)]" />
      <div class="container">
        <div class="row">
          <div class="col-lg-6">
            <h1 :class="['reservation-title', anim(2)]">PAYMENT</h1>
            <p :class="[anim(3)]">
              Finish your payment before
              <span class="text-danger font-weight-bold">
                20 Nov 2023, 20:00
              </span>
            </p>
          </div>
          <div class="col-lg-6 position-relative">
            <ReservationStep
              :active="2"
              :class="['d-none d-md-flex', anim(4)]"
            />
          </div>
        </div>
        <div class="row">
          <div class="col-lg-6 position-relative">
            <div :class="['payment-wrapper', anim(5)]">
              <div class="row mb-4">
                <div class="col-md-6 mb-3">
                  <h5 class="text-uppercase">TOTAL TO PAY</h5>
                  <h2 class="text-uppercase">IDR2.000.000</h2>
                </div>
                <div class="col-md-6">
                  <h5 class="text-uppercase mb-0">PAYMENT METHOD</h5>
                  <div class="d-flex align-items-center">
                    <img
                      src="/img/reservation/logo/bni.png"
                      alt="bni"
                      class="img-fluid mr-2"
                    />
                    <p class="mb-0">BNI Virtual Account</p>
                  </div>
                </div>
              </div>
              <div class="mb-3">
                <h5 class="text-uppercase">virtual account number</h5>
                <h2>
                  12345678901234567890
                  <button class="btn p-0" @click="copyFunc">
                    <img
                      src="/img/common/img_icon-copy.svg"
                      alt="copy"
                      class="img-fluid"
                    />
                  </button>
                </h2>
              </div>
              <div class="verification-wrapper">
                <p class="mb-0 text-muted">
                  Verification process will take less than 10 minutes after
                  payment succeed.
                </p>
              </div>
              <div class="how-to-pay mt-4">
                <h5 class="text-uppercase mb-3">How to Pay</h5>
                <ul class="pay-list">
                  <li
                    v-for="(item, i) in payList"
                    :class="['pay-item', item.value === 'atm' ? 'active' : '']"
                    :key="i"
                  >
                    {{ item.text }}
                  </li>
                </ul>
                <ol class="how-to-step">
                  <li>Select other transactions on the main menu.</li>
                  <li>Select transfer.</li>
                  <li>Select to BCA virtual account.</li>
                  <li>Insert BCA Virtual account number.</li>
                  <li>Insert the payable amount, then confirm.</li>
                  <li>Payment complete</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
