<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const [target, anim] = useScrollAnim()

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")
const outlet_id = isSuperClub ? NIGHT_CLUB_OUTLET_ID : BEACH_CLUB_OUTLET_ID

onMounted(() => {
  dataLayer({
    event: "failed_payment",
  })

  // meta
  dataLayer({
    event: "failed_payment_477594907087579",
    meta_event: "failed_payment",
  })
  // tiktok
  dataLayer({
    event: "failed_payment_7246300868616716289",
    tiktok_trigger_event: "failed_payment",
  })
})
</script>

<template>
  <AntiCover
    :img="
      outlet_id === NIGHT_CLUB_OUTLET_ID
        ? '/img/home/about/Atlas-Night-Club.jpg'
        : '/img/reservation/img_reservation-failed.jpg'
    "
    img-height="h-vh-100"
    content-max-width="w-vw-100"
    title=""
    label=""
    text=""
    class-name="sc-reservation-success failed"
    :class="outlet_id === NIGHT_CLUB_OUTLET_ID ? 'super-club' : ''"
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
            Payment didn't go through smoothly this time. Let's give it another
            shot, shall we? Double-check your payment info and try again.
          </p>
          <AntiButton
            variant="primary"
            :class-name="['px-5', anim(4)]"
            :link="`/${
              outlet_id === NIGHT_CLUB_OUTLET_ID ? 'super' : 'beach'
            }-club/reservation`"
            @click="
              () =>
                dataLayer({
                  event: 'click_retry_payment',
                  button_click: 'Retry Payment',
                })
            "
          >
            Retry Payment
          </AntiButton>
        </div>
      </div>
    </div>
  </AntiCover>
</template>
