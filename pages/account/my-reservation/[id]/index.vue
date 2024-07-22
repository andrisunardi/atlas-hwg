<script setup>
import moment from "moment-timezone"
import { RESERVATION_STATUS } from "@/utils/types/Reservation"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const authApi = useAuth()
const router = useRoute()
const id = router.params.id.toString()

const data = await authApi.handleMyReservationDetail(id)

console.log("data", data)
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
            <span class="text-danger d-md-none font-weight-bold">05:00</span>
          </div>
        </div>
      </div>
      <div class="status-pay">
        <span class="text-danger d-md-block d-none font-weight-bold"
          >05:00</span
        >
        <AntiButton variant="primary" class=""> PAY NOW </AntiButton>
      </div>
    </div>
    <div class="detail-wrapper">
      <div class="item-status" :class="RESERVATION_STATUS[data?.status]">
        <span>{{ data?.status_text }}</span>
      </div>
      <div v-if="data?.outlet?.name" class="detail-item">
        <div class="detail-icon">
          <img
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
          <img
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
      <div class="detail-item">
        <div class="detail-icon">
          <img
            :src="`/img/reservation/img_reservation-time.svg`"
            alt="calendar"
            class="img-fluid"
          />
        </div>
        <div>
          <p class="mb-0">1st Half (10am - 4pm) (dummy)</p>
        </div>
      </div>
      <div class="detail-section my-4">
        <img
          :src="data?.details[0]?.table?.category?.image_url"
          class="section-thumbnail img-fluid"
          alt="thumbnail"
        />
        <div>
          <p class="mb-0 text-uppercase text-gray-500">Mid Section (dummy)</p>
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
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h5 class="mb-0 font-weight-normal">Need to be paid</h5>
        <h5 class="mb-0">IDR{{ formatPrice(data?.details[0]?.price) }}</h5>
      </div>
    </div>
  </div>
</template>
