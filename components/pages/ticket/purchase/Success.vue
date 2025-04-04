<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import type { PaymentInfoDetailApi } from "~/models/Ticket"

const [target, anim] = useScrollAnim()
const router = useRouter()
const route = useRoute()
const ticketStore = useTicket()

const alreadyPayed = ref(false)

const ticketCode = route.query.code

const data: PaymentInfoDetailApi = await ticketStore.getPurchaseSuccess(
  ticketCode
)

// onMounted(async () => {
//   if (data) {
//     store.$reset()
//     const getOrder = data

//     ecomDataLayer({
//       event: "purchase",
//       date_visit: moment(getOrder?.datetime).format("YYYY-MM-DD"),
//       spot_visit: `${getOrder?.detail?.table?.category?.name} (${getOrder?.detail?.table?.name})`,
//       addon_package: getOrder?.table_package?.name || undefined,
//       payment_method: getOrder?.payment?.type_text,
//       ecommerce: {
//         transaction_id: getOrder?.payment?.transaction_id,
//         currency: "IDR",
//         value: getOrder?.payment?.amount,
//         coupon: "None",
//         userEmail: orderData?.email,
//         items: [
//           {
//             item_id: getOrder?.details[0]?.table?.id,
//             item_name: `${getOrder?.detail?.table?.category?.name} (${getOrder?.detail?.table?.name})`,
//             affiliation:
//               outlet_id === BEACH_CLUB_OUTLET_ID
//                 ? "Atlas Beach Club"
//                 : "Atlas Super Club",
//             coupon: "None",
//             currency: "IDR",
//             discount: "None", //'without quotation mark',
//             index: 1, //'increase for each item in list',
//             item_brand:
//               outlet_id === BEACH_CLUB_OUTLET_ID
//                 ? "Atlas Beach Club"
//                 : "Atlas Super Club",
//             item_list_id: localStorage.getItem("item_reserve"), // booking_from_header_reserve, etc
//             item_list_name: localStorage.getItem("item_name"), // Booking From Header Reserve, etc
//             item_variant: getOrder?.details[0]?.table_price?.name || null,
//             price: getOrder?.payment?.amount, //'without quotation mark & plain number without 1000 separator',
//             quantity: 1, //'without quotation mark'
//           },
//         ],
//       },
//     })

//     // meta
//     dataLayer({
//       event: "purchase_477594907087579",
//       meta_event: "Purchase",
//     })
//     // tiktok
//     // dataLayer({
//     //   event: "purchase_7246300868616716289",
//     //   tiktok_trigger_event: "purchase",
//     // })
//     dataLayer({
//       event: "purchase_7246300868616716289",
//       tiktok_trigger_event: "CompletePayment",
//     })

//     dataLayer({
//       event: "purchase_11011976309",
//       conversion_label: "6qpUCNXon50YEPXY9YIp",
//       conversion_value: orderData?.value?.detail?.price,
//     })
//   }
// })
let intervalId: any

const verifyPayment = async () => {
  if (ticketCode) {
    const verifyInfo = await ticketStore.handleVerifyPayment(ticketCode)

    if (verifyInfo.status !== 2) {
      alreadyPayed.value = false
      router.push("/ticket/purchase/failed")
    }
    ticketStore.$reset()
  }
}

onMounted(() => {
  verifyPayment()
  intervalId = setInterval(() => {
    verifyPayment()
  }, 5000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})
</script>

<template>
  <AntiCover
    :img="
      outlet_id === NIGHT_CLUB_OUTLET_ID
        ? '/img/home/about/Atlas-Night-Club.jpg'
        : '/img/home/about/Atlas-Beach-Fest.jpg'
    "
    img-height="h-vh-100"
    content-max-width="w-vw-100"
    title=""
    label=""
    text=""
    class-name="sc-booking-success"
    :class="outlet_id === NIGHT_CLUB_OUTLET_ID ? 'super-club' : ''"
    img-overlay="20"
    theme="test"
  >
    <div class="success-wrapper" ref="target">
      <div class="row h-100 align-items-center mt-5 mt-md-0">
        <div class="col-md-6 col-left mb-5">
          <h6 :class="['text-uppercase text-white', anim(1)]">
            Payment Successful
          </h6>
          <h1 :class="['success-title', anim(2)]">
            can’t wait to <br />
            see you!
          </h1>
          <p :class="['text-white', anim(3)]">
            We’ve sent your booking details to <b>{{ data?.email }}</b
            >, See you soon!
          </p>
          <AntiButton
            variant="primary"
            :class-name="['px-5', anim(4)]"
            link="/ticket/easter"
          >
            EXPLORE OUR PACKAGES
          </AntiButton>
        </div>
        <div class="offset-md-1 col-md-5">
          <div class="booking-info">
            <h6 class="booking-title mb-0">Your Booking</h6>
            <div class="booking-detail">
              <div class="booking-place-time py-3">
                <div class="place-time-item">
                  <NuxtImg
                    loading="lazy"
                    :src="`/img/reservation/icon/location${
                      isSuperClub ? '-super' : ''
                    }.svg`"
                    alt="location"
                    class="img-fluid"
                  />
                  <p class="mb-0">
                    Atlas
                    {{ isSuperClub ? "Super Club" : "Beach Club" }}
                  </p>
                </div>
                <div class="place-time-item">
                  <NuxtImg
                    loading="lazy"
                    :src="`/img/reservation/icon/event-ticket.svg`"
                    alt="location"
                    class="img-fluid"
                  />
                  <p class="mb-0">EASTER SUNDAY AT ATLAS BEACH CLUB!</p>
                </div>
                <div class="place-time-item">
                  <NuxtImg
                    loading="lazy"
                    :src="`/img/reservation/icon/info-icon.svg`"
                    alt="location"
                    class="img-fluid"
                  />
                  <p class="mb-0">
                    ALL PRICES ARE INCLUDE 10% GOUVERNMENT TAX &
                    10% SERVICE CHARGE
                  </p>
                </div>
              </div>
              <div class="booking-list-wrapper">
                <div
                  v-for="(item, i) in data?.details"
                  class="booking-list mb-3"
                >
                  <div class="booking-item">
                    <div class="col-left w-100">
                      <div class="w-100px">
                        <AntiRatioImage
                          src="/img/ticket/easter-banner.png"
                          class-name="img-fluid"
                          ratio="r-1-1"
                          alt="image"
                        />
                      </div>
                      <div class="body-wrapper w-100">
                        <p class="font-size-14px text-uppercase mb-1">
                          {{ item.item.name }}
                        </p>
                        <h5 class="mb-1">
                          {{
                            currencyConverter(
                              parseInt(item?.item.price || 0),
                              ticketStore?.currency
                            )
                          }}
                        </h5>

                        <div class="mb-1 qty-section">
                          <h5 v-if="item?.quantity">
                            QTY: {{ item?.quantity }}
                          </h5>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div v-if="item?.price" class="mt-2">
                    <div class="booking-total mb-3">
                      <h5 class="font-weight-normal mb-0">Subtotal</h5>
                      <h4 class="mb-0 subtotal">
                        {{
                          currencyConverter(
                            parseInt(item?.price || 0),
                            ticketStore?.currency
                          )
                        }}
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <hr class="my-4" />
                <div class="booking-total mb-1">
                  <h5 class="font-weight-normal mb-0">Total</h5>
                  <h4 class="mb-0">
                    {{
                      currencyConverter(
                        data?.payment?.amount,
                        ticketStore?.currency
                      )
                    }}
                  </h4>
                </div>
                <div class="d-flex justify-content-end">
                  <p class="mb-0 font-size-14px text-success">
                    Paid Via
                    <span class="text-uppercase">
                      {{ data?.payment?.type_text }}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AntiCover>
</template>
