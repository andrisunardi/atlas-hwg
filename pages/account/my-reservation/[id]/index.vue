<script setup>
import moment from "moment-timezone"
import { RESERVATION_STATUS } from "@/utils/types/Reservation"
import GlobalCountdown from "@/components/global/countdown.vue"
import { MY_RESERVATION_PAYMENT_LABEL } from "@/utils/Constants"

import { dataLayer } from "@/utils/Utils"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const authApi = useAuth()
const router = useRoute()
const id = router.params.id.toString()

const data = await authApi.handleMyReservationDetail(id)

const handleDataLayer = () => {
  dataLayer({ ecommerce: null }) // Clear the previous ecommerce object.
  dataLayer({
    event: "purchase",
    date_visit: moment(data.datetime).format("YYYY-MM-DD"),
    spot_visit: `${data?.details[0]?.table?.category?.name} (${data?.details[0]?.table?.name})`,
    addon_package: "None",
    payment_method: `Paid with ${data?.payment?.type_text}`,
    ecommerce: {
      currency: "IDR",
      value: 4000000,
      transaction_id: data?.payment?.transaction_id,
      coupon: "None",
      items: [
        {
          item_id: data?.details[0]?.table?.id,
          item_name: `${data?.details[0]?.table?.category?.name} (${data?.details[0]?.table?.name})`,
          affiliation: data?.outlet?.name,
          coupon: "None",
          currency: "IDR",
          discount: "None", //'without quotation mark',
          index: 1, //'increase for each item in list',
          item_brand: data?.outlet?.name,
          item_list_id: "booking_from_my_reservation",
          item_list_name: "Booking From My Reservation",
          item_variant: `${
            data?.table_price_group?.name
          } (${convertTo12HourFormat(data?.table_price_group?.start_time)}
            - ${convertTo12HourFormat(data?.table_price_group?.end_time)})`,
          price: data?.details[0]?.price, //'without quotation mark & plain number without 1000 separator',
          quantity: 1, //'without quotation mark'
        },
      ],
    },
  })
}

onMounted(() => {
  handleDataLayer()
})
</script>

<template>
  <div class="account-reservation-detail">
    <AntiBreadcrumb
      class="pb-3 breadcrumb-account"
      :noRootUrl="true"
      :path="`/account/my-reservation/${id}`"
    />
    <div
      v-if="data?.status === RESERVATION_STATUS.WaitingForPayment"
      class="reservation-status mb-3"
    >
      <div class="mr-3">
        <div class="d-flex">
          <span class="pr-1"><i class="ail ai-info-circle" /></span>
          <div>
            <p class="mb-0">Proceed to payment to safe your spot</p>
            <span class="text-danger d-md-none font-weight-bold">
              <GlobalCountdown
                v-if="data?.payment?.expired_at"
                :expired-date="data?.payment?.expired_at"
              />
            </span>
          </div>
        </div>
      </div>
      <div class="status-pay">
        <span class="text-danger d-md-block d-none font-weight-bold">
          <GlobalCountdown
            v-if="data?.payment?.expired_at"
            :expired-date="data?.payment?.expired_at"
          />
        </span>
        <AntiButton
          variant="primary"
          class=""
          :link="data?.payment?.invoice_url"
        >
          <!-- @click="handlePayDataLayer" -->
          PAY NOW
        </AntiButton>
      </div>
    </div>
    <div class="detail-wrapper">
      <div class="item-status" :class="RESERVATION_STATUS[data?.status]">
        <span>{{ data?.status_text }}</span>
      </div>
      <div v-if="data?.outlet?.name" class="detail-item">
        <div class="detail-icon">
          <NuxtImg
            loading="lazy"
            :src="`/img/reservation/img_reservation-location.svg`"
            alt="calendar"
            class="img-fluid"
          />
        </div>
        <div>
          <p class="mb-0">{{ data?.outlet?.name }}</p>
        </div>
      </div>
      <div class="detail-item">
        <div class="detail-icon">
          <NuxtImg
            loading="lazy"
            :src="`/img/reservation/img_reservation-calendar.svg`"
            alt="calendar"
            class="img-fluid"
          />
        </div>
        <div>
          <p class="mb-0">
            {{ moment(data.datetime).format("ddd, D MMM YYYY") }}
          </p>
          <p v-if="data?.event?.name" class="mb-0 font-size-14px text-gray-500">
            Special Performance: {{ data?.event?.name }}
          </p>
        </div>
      </div>
      <div class="detail-item" v-if="data?.table_price_group?.name">
        <div class="detail-icon">
          <NuxtImg
            loading="lazy"
            :src="`/img/reservation/img_reservation-time.svg`"
            alt="calendar"
            class="img-fluid"
          />
        </div>
        <div>
          <p class="mb-0">
            {{ data?.table_price_group?.name }} ({{
              convertTo12HourFormat(data?.table_price_group?.start_time)
            }}
            - {{ convertTo12HourFormat(data?.table_price_group?.end_time) }})
          </p>
        </div>
      </div>
      <div class="detail-section my-4">
        <NuxtImg
          loading="lazy"
          :src="data?.details[0]?.table?.category?.image_url"
          class="section-thumbnail img-fluid"
          alt="thumbnail"
        />
        <div>
          <p class="mb-0 text-uppercase text-gray-500">
            {{ data?.details[0]?.table?.category?.table_section?.name }}
          </p>
          <h5>
            {{ data?.details[0]?.table?.category?.name }} ({{
              data?.details[0]?.table?.name
            }})
          </h5>
        </div>
      </div>
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h5 class="mb-0 font-weight-normal">Subtotal</h5>
        <h3 class="mb-0 text-secondary">
          IDR{{ formatPrice(data?.details[0]?.price) }}
        </h3>
      </div>
      <hr />
      <div v-if="data?.status !== RESERVATION_STATUS.PaymentExpired">
        <div class="mb-4 d-flex justify-content-between">
          <h5 class="mb-0 font-weight-normal">
            {{ MY_RESERVATION_PAYMENT_LABEL[RESERVATION_STATUS[data?.status]] }}
          </h5>
          <div class="float-right">
            <h5 class="mb-0">IDR{{ formatPrice(data?.details[0]?.price) }}</h5>
            <p
              v-if="data?.payment?.type_text"
              class="mb-0 text-secondary text-uppercase font-size-12px"
            >
              Paid with {{ data?.payment?.type_text }}
            </p>
          </div>
        </div>
        <AntiButton
          variant="outline-primary"
          :link="`https://wa.me/${data?.outlet?.contact}`"
          @click="
            () => {
              dataLayer({
                event: 'click_reschedule',
              })
            }
          "
          target="_blank"
        >
          Resechedule
        </AntiButton>
      </div>
    </div>
  </div>
</template>
