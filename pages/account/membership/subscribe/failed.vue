<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

definePageMeta({
  layout: "reservation",
  middleware: "auth-protection",
})

const [target, anim] = useScrollAnim()

onMounted(() => {
  dataLayer({
    event: "failed_payment",
  })
})
</script>

<template>
  <AntiCover
    :img="'/img/reservation/img_reservation-failed.jpg'"
    img-height="h-vh-100"
    content-max-width="w-vw-100"
    title=""
    label=""
    text=""
    class-name="sc-reservation-success failed"
    img-overlay="20"
    theme="light"
  >
    <div class="success-wrapper" ref="target">
      <div class="row h-100 align-items-center mt-5 mt-md-0">
        <div class="col-md-7 col-left mb-5">
          <h6 :class="['text-uppercase text-white', anim(1)]">
            PAYMENT FAILED
          </h6>
          <h1 :class="['success-title', anim(2)]">
            OOPS, LOOKS LIKE <br />
            WE HIT A LITTLE BUMP!
          </h1>
          <p :class="['text-white', anim(3)]">
            Payment didn't go through smoothly this time. <br />
            Let's give it another shot, shall we? Double-check your payment info
            and try again.
          </p>
          <AntiButton
            variant="primary"
            :class-name="['px-5', anim(4)]"
            :link="`/account/membership/subscribe/confirm`"
            @click="
              () => {
                dataLayer({
                  event: 'click_retry_payment',
                })
              }
            "
          >
            Retry Payment
          </AntiButton>
        </div>
      </div>
    </div>
  </AntiCover>
</template>
