<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import moment from "moment-timezone"

const [target, anim] = useScrollAnim()

const store = useReservation()
const route = useRoute()
const orderData: any = ref(null)
const outlet_id = useCookie<number>("outlet_id").value

onMounted(async () => {
  const api = useApi()
  const reservation_id = route.query.reservation_id

  try {
    const { data } = await api.get({
      url: `/api/v1/reservation/detail?reservation_id=${reservation_id}`,
    })

    orderData.value = data
    store.$reset()
  } catch (error) {
    api.handleError(error)
  } finally {
    const getOrder = orderData.value

    ecomDataLayer({
      event: "purchase",
      date_visit: moment(getOrder?.datetime).format("YYYY-MM-DD"),
      spot_visit: `${getOrder?.detail?.table?.category?.name} (${getOrder?.detail?.table?.name})`,
      addon_package: getOrder?.table_package?.name || undefined,
      payment_method: getOrder?.payment?.type_text,
      ecommerce: {
        transaction_id: getOrder?.payment?.transaction_id,
        currency: "IDR",
        value: getOrder?.payment?.amount,
        coupon: "None",
        items: [
          {
            item_id: getOrder?.details[0]?.table?.id,
            item_name: `${getOrder?.detail?.table?.category?.name} (${getOrder?.detail?.table?.name})`,
            affiliation:
              outlet_id === BEACH_CLUB_OUTLET_ID
                ? "Atlas Beach Club"
                : "Atlas Super Club",
            coupon: "None",
            currency: "IDR",
            discount: "None", //'without quotation mark',
            index: 1, //'increase for each item in list',
            item_brand:
              outlet_id === BEACH_CLUB_OUTLET_ID
                ? "Atlas Beach Club"
                : "Atlas Super Club",
            item_list_id: localStorage.getItem("item_reserve"), // booking_from_header_reserve, etc
            item_list_name: localStorage.getItem("item_name"), // Booking From Header Reserve, etc
            item_variant:
              getOrder?.details[0]?.table_price?.group?.name || null,
            price: getOrder?.payment?.amount, //'without quotation mark & plain number without 1000 separator',
            quantity: 1, //'without quotation mark'
          },
        ],
      },
    })

    // meta
    dataLayer({
      event: "purchase_477594907087579",
      meta_event: "Purchase",
    })
    // tiktok
    // dataLayer({
    //   event: "purchase_7246300868616716289",
    //   tiktok_trigger_event: "purchase",
    // })
    dataLayer({
      event: "purchase_7246300868616716289",
      tiktok_trigger_event: "CompletePayment",
    })
    dataLayer({
      event: "purchase_11011976309",
      conversion_label: "6qpUCNXon50YEPXY9YIp",
      conversion_value: orderData.payment.amount,
    })
    dataLayer({
      event: "purchase_7246300868616716289",
      tiktok_trigger_event: "CompletePayment",
    })
    dataLayer({
      event: "purchase_11011976309",
      conversion_label: "6qpUCNXon50YEPXY9YIp",
      conversion_value: orderData.payment.amount,
    })
  }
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
    class-name="sc-reservation-success"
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
            We’ve sent your booking details to <b>{{ orderData?.email }} </b>,
            but you can also see your booking by logging in to your Fly HWG App.
            See you soon!
          </p>
          <AntiButton
            variant="primary"
            :class-name="['px-5', anim(4)]"
            link="/"
          >
            Back to Home
          </AntiButton>
        </div>
        <div class="offset-md-1 col-md-5">
          <div v-if="orderData" class="booking-info">
            <h6 class="booking-title mb-0">Your Booking</h6>
            <div class="booking-detail">
              <div class="booking-place-time py-3">
                <div class="place-time-item">
                  <img
                    :src="`/img/reservation/icon/location${
                      outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
                    }.svg`"
                    alt="location"
                    class="img-fluid"
                  />
                  <p class="mb-0">
                    {{ orderData.detail.table.category.outlet.name }}
                  </p>
                </div>
                <div v-if="orderData.datetime" class="place-time-item">
                  <img
                    :src="`/img/reservation/icon/calendar${
                      outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
                    }.svg`"
                    alt="calendar"
                    class="img-fluid"
                  />
                  <p class="mb-0">
                    {{ moment(orderData.datetime).format("ddd, DD MMMM YYYY") }}
                  </p>
                </div>
                <div
                  v-if="orderData.details[0].table_price"
                  class="place-time-item"
                >
                  <img
                    :src="`/img/reservation/img_reservation-time${
                      outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
                    }.svg`"
                    alt="calendar"
                    class="img-fluid"
                  />
                  <p class="mb-0">
                    {{ orderData.details[0].table_price.group.name }}
                    ({{
                      convertTo12HourFormat(
                        orderData.details[0].table_price.group.start_time
                      )
                    }}
                    -
                    {{
                      convertTo12HourFormat(
                        orderData.details[0].table_price.group.end_time
                      )
                    }})
                  </p>
                </div>
              </div>
              <div v-if="orderData.detail.id" class="booking-list mb-3">
                <div class="booking-item">
                  <div class="col-left w-100">
                    <div class="w-100px">
                      <AntiRatioImage
                        :src="orderData.detail.table.category.image_url"
                        class-name="img-fluid"
                        ratio="r-1-1"
                        alt="image"
                      />
                    </div>
                    <div class="body-wrapper w-100">
                      <p class="font-size-14px text-uppercase mb-1">
                        {{
                          orderData.details[0].table.category.table_section.name
                        }}
                        (FOR
                        {{
                          orderData?.detail?.table?.category?.maximum_capacity
                        }}
                        PEOPLE)
                      </p>
                      <h5 class="mb-1">
                        {{ orderData?.detail?.table?.category?.name }}
                        <span v-if="orderData?.detail?.table?.name">
                          ({{ orderData.detail.table.name }})
                        </span>
                      </h5>

                      <h5 v-if="orderData?.table_package?.name" class="mb-1">
                        {{ orderData.table_package.name }}
                      </h5>
                      <!-- <div class="w-100 d-flex justify-content-between">
                        <p class="font-size-14px mb-0 d-md-none">
                          {{
                            currencyConverter(
                              orderData.payment.amount,
                              store.currency
                            )
                          }}
                        </p>
                      </div> -->
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <!-- <div v-if="orderData.payment.amount" class="booking-total mb-3">
                  <h5 class="font-weight-normal mb-0">Subtotal**</h5>
                  <h4 class="mb-0 subtotal">
                    {{
                      currencyConverter(
                        orderData.payment.amount,
                        store.currency
                      )
                    }}
                  </h4>
                </div> -->
                <hr class="my-4" />
                <div class="booking-total mb-1">
                  <h5 class="font-weight-normal mb-0">
                    <!-- {{ orderData.payment_type_text }} -->
                    Subtotal
                  </h5>
                  <h4 class="mb-0">
                    {{
                      currencyConverter(
                        orderData.payment.amount,
                        store.currency
                      )
                    }}
                  </h4>
                </div>
                <div class="d-flex justify-content-end">
                  <p class="mb-0 font-size-14px text-success">
                    Paid Via
                    <span class="text-uppercase">{{
                      orderData.payment.type_text
                    }}</span>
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
