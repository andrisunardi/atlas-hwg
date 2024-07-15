<script setup>
import moment from "moment"
import { RESERVATION_STATUS } from "@/utils/types/Reservation"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const authApi = useAuth()
const reservationData = ref(null)
const isLoading = ref(true)

watchEffect(async () => {
  const getList = await authApi.handleMyReservation()
  if (getList) {
    reservationData.value = getList
    isLoading.value = false
  }
})
</script>

<template>
  <div class="account-reservation">
    <h1 class="mb-3 mb-md-5 text-uppercase text-secondary">My Reservation</h1>
    <div v-if="isLoading" class="reservation-list-loading">
      <div class="atlas-loading">
        <img
          src="/img/navbar/img_navbar-primary.svg"
          class="img-fluid img-loading"
          alt="logo"
        />
      </div>
    </div>
    <ul
      class="reservation-list"
      v-if="!isLoading && reservationData.length > 0"
    >
      <li v-for="(item, i) in reservationData" :key="item.id">
        <div
          class="reservation-status"
          v-if="item?.status === RESERVATION_STATUS.WaitingForPayment"
        >
          <div class="mr-3">
            <div class="d-flex">
              <span class="pr-1"><i class="ail ai-info-circle" /></span>
              <div>
                <p class="mb-0">Proceed to payment to safe your spot</p>
                <span class="text-danger d-md-none font-weight-bold">
                  05:00
                </span>
              </div>
            </div>
          </div>
          <div class="status-pay">
            <span class="text-danger d-md-block d-none font-weight-bold">
              05:00
            </span>
            <span class="text-gray-200">|</span>
            <nuxt-link
              href="/account/my-reservation/test"
              class="btn p-0 text-secondary whitespace-nowrap"
            >
              PAY NOW <i class="air ai-angle-right pl-2" />
            </nuxt-link>
          </div>
        </div>
        <nuxt-link href="/account/my-reservation/test">
          <div class="reservation-item">
            <div class="item-body">
              <div class="d-md-flex">
                <img
                  :src="item?.details[0]?.table?.category?.image_url"
                  class="item-thumbnail img-fluid mb-3 mb-md-0 mr-3"
                  alt="thumbnail"
                />
                <div>
                  <p class="mb-0 text-muted">
                    {{ item?.details[0]?.table?.category?.outlet?.name }}
                  </p>
                  <p class="mb-0 text-uppercase">
                    {{ item?.details[0]?.table?.category?.table_section?.name }}
                    (Up to {{ item?.details[0]?.table?.category?.max_capacity }}
                    People)
                  </p>
                  <h5 class="mb-0">
                    {{ item?.details[0]?.table?.category?.name }}
                    ({{ item?.details[0]?.table?.name }})
                  </h5>
                </div>
              </div>
              <div v-if="item?.status_text">
                <div
                  class="item-status"
                  :class="RESERVATION_STATUS[item?.status]"
                >
                  <span>{{ item?.status_text }}</span>
                </div>
              </div>
            </div>
            <div class="item-footer">
              <div class="footer-left">
                <div class="reservation-info">
                  <div class="pr-2">
                    <img
                      :src="`/img/reservation/img_reservation-calendar.svg`"
                      alt="calendar"
                      class="img-fluid mb-2"
                    />
                  </div>
                  <div class="info-text">
                    <p class="mb-0">
                      {{ moment(item?.datetime).format("ddd, DD MMM yyyy") }}
                    </p>
                    <p class="mb-0 text-gray-500 font-size-14px">
                      Special Performance: R3HAB
                    </p>
                  </div>
                </div>
                <div class="reservation-info">
                  <div class="pr-2">
                    <img
                      :src="`/img/reservation/img_reservation-time.svg`"
                      alt="calendar"
                      class="img-fluid mb-2"
                    />
                  </div>
                  <div>
                    <p class="mb-0">
                      {{ item?.details[0]?.table_price?.group?.name }}
                      ({{ item?.details[0]?.table_price?.group?.start_time }}
                      -
                      {{ item?.details[0]?.table_price?.group?.end_time }})
                    </p>
                    <p class="mb-0 text-gray-500 font-size-14px">
                      Special Performance: R3HAB
                    </p>
                  </div>
                </div>
              </div>
              <div class="footer-right mt-md-0 mt-4">
                <h5 class="mb-0">
                  IDR{{ formatPrice(item?.payments[0]?.amount) }}
                </h5>
                <p class="mb-0 text-secondary text-uppercase font-size-12px">
                  Paid with {{ item?.payments[0].type_text }}
                </p>
              </div>
            </div>
          </div>
        </nuxt-link>
      </li>
    </ul>
    <div
      v-if="!isLoading && reservationData.length <= 0"
      class="d-flex justify-content-center align-items-center flex-column"
    >
      <h6 class="text-gray-200 text-uppercase text-center">
        WELL, YOU HAVE no RESERVATION YET, but...
      </h6>
      <h2 class="h1 text-gray-400 text-uppercase text-center">
        Grab the limited <br />
        spots now
      </h2>
      <AntiButton variant="primary" class-name="px-5">Reserve</AntiButton>
    </div>
  </div>
</template>
