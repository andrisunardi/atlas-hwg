<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import moment from "moment"
import type { Detail, PaymentInfoDetailApi, TicketMenu } from "~/models/Ticket"
import type { FormDisplay } from "~/utils/types/Reservation"

const [target, anim] = useScrollAnim()
const page = usePage()
const ticketStore = useTicket()
const router = useRouter()
const route = useRoute()

const alreadyPayed = ref(false)
const isPending = ref(false)
const isExpired = ref(false)

const ticketCode = route.query.code
const outlet_id = page.getOutletId

const data: PaymentInfoDetailApi = await ticketStore.getPurchaseSuccess(
  ticketCode
)

let intervalId: any

const verifyPayment = async () => {
  if (ticketCode) {
    const verifyInfo = await ticketStore.handleVerifyPayment(ticketCode)

    if (verifyInfo.status === 2) {
      alreadyPayed.value = true
      isPending.value = false
      isExpired.value = true
      // router.push("/ticket/easter")
    }
    if (verifyInfo.status === 5) {
      alreadyPayed.value = false
      isPending.value = false
      isExpired.value = true
      // router.push("/ticket/easter")
    }
    if (verifyInfo.status === 1) {
      isPending.value = true
      alreadyPayed.value = false
      isExpired.value = false
    }
  }
}

onMounted(() => {
  verifyPayment()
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
  intervalId = setInterval(() => {
    verifyPayment()
  }, 5000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})

const handlePurchaseFailed = async () => {
  if (isExpired.value) {
    const sendData = {
      ticket_template_id: data.template.id,
      date_of_birth: moment(data.date_of_birth).format("YYYY-MM-DD"),
      name: data.name,
      phone: data.phone,
      email: data.email,
      nationality_id: data.nationality.id,
      eta: data.eta,
      notes: data.notes,
      items: data.details?.map((item: Detail) => {
        return {
          item_id: item?.item?.id,
          quantity: item?.quantity,
        }
      }),
    }

    dataLayer({
      event: "click_retry_payment",
      button_click: "Retry Payment",
    })
    const submitForm = await ticketStore.handleProceed(sendData)

    window.open(submitForm.payment.invoice_url, "_blank")
    return
  }

  if (isPending && data.payment.invoice_url) {
    dataLayer({
      event: "click_retry_payment",
      button_click: "Retry Payment",
    })
    window.open(data.payment.invoice_url, "_blank")
  }
}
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
            {{
              isPending
                ? "Your Payment Status is Pending"
                : "Your Payment Failed"
            }}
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
            @click="handlePurchaseFailed"
          >
            {{ isPending ? "Continue Your Payment" : "Retry Payment" }}
          </AntiButton>
        </div>
      </div>
    </div>
  </AntiCover>
</template>
