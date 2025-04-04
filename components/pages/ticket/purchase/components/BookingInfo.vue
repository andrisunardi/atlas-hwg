<script setup lang="ts">
import { currencyConverter } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"
import type { TicketContent } from "~/models/Ticket"

const { ticketContentData, handleSaveFormInput } = defineProps<{
  ticketContentData?: TicketContent
  handleSaveFormInput: any
}>()

const [target, anim] = useScrollAnim("fadeInUp")

const reservation = useReservation()
const ticketStore = useTicket()

const route = useRoute()

const isSuperClub = computed(() => route.path.includes("super-club"))
const isAllBooked = computed(() => {
  const menusStore = ticketStore?.ticketItems?.map((item) => item.id).sort()
  const menusData = ticketContentData?.menus?.map((item) => item.id).sort()

  return JSON.stringify(menusStore) === JSON.stringify(menusData)
})

const handleDatalayer = (title: any, price: any) => {
  dataLayer({
    event: "click_ticket_book_now",
    content_title: title,
    content_price: price,
  })
}

const increase = (id: number) => {
  ticketStore.increaseTicketQuantity(id)
}

const decrease = (id: number) => {
  ticketStore.decreaseTicketQuantity(id)
}

const handeAddProduct = (data: any) => {
  if (data) {
    ticketStore.addProduct(data)
    handleDatalayer(data?.menu?.title, data?.menu?.price)
  }
}
</script>

<template>
  <div :class="['booking-info', anim(12)]" ref="target" id="summary">
    <div class="booking-title-wrapper">
      <h2 class="h6 booking-title mb-0">Your Booking</h2>
      <span>|</span>
      <AntiButton
        variant="link"
        link="/ticket/easter"
        @click="handleSaveFormInput"
      >
        <span class="h6"> BACK TO PACKAGES</span>
      </AntiButton>
    </div>

    <!-- Booking details -->
    <div class="booking-detail">
      <div class="booking-place-time py-3">
        <!-- Location display -->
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
            ALL PRICES ARE INCLUDE 10% GOUVERNMENT TAX & 10% SERVICE CHARGE
          </p>
        </div>
      </div>

      <div class="booking-list-wrapper">
        <!-- Section display -->
        <div
          v-for="ticket in ticketStore?.ticketItems"
          :key="ticket?.id"
          class="booking-list mb-3"
        >
          <div class="booking-item" v-if="ticket?.id">
            <div class="col-left w-100">
              <div class="w-100px">
                <AntiRatioImage
                  :src="ticket?.image"
                  class-name="img-fluid"
                  ratio="r-1-1"
                  alt="image"
                />
              </div>
              <div class="body-wrapper w-100">
                <p class="font-size-14px text-uppercase mb-1">
                  {{ ticket?.name }}
                </p>
                <h5 class="mb-1">
                  {{
                    currencyConverter(
                      parseInt(ticket?.price || 0),
                      reservation?.currency
                    )
                  }}
                </h5>

                <div class="mb-1 qty-section">
                  <h5 v-if="ticket?.qty">QTY:</h5>
                  <div class="qty-btn-section">
                    <button @click="decrease(ticket.id)">-</button>
                    <span>{{ ticket?.qty }}</span>
                    <button @click="increase(ticket.id)">+</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="d-flex justify-content-end">
            <button
              v-if="reservation.currency !== 'IDR'"
              class="btn d-flex p-0"
              v-tooltip="{
                triggers: ['hover', 'click'],
                content:
                  'The currency conversion is an approximation; the exact charge depends on the current exchange rate.',
              }"
            >
              <h6 class="mb-0 text-secondary">ESTIMATED PRICE</h6>
              <NuxtImg
                loading="lazy"
                src="/img/common/img_icon-info-round.svg"
                class="img-fluid ml-2"
                alt="info"
              />
            </button>
          </div>
          <div v-if="ticket?.subTotal" class="mt-2">
            <div class="booking-total mb-3">
              <h5 class="font-weight-normal mb-0">Subtotal</h5>
              <h4 class="mb-0 subtotal">
                {{
                  currencyConverter(
                    parseInt(ticket?.subTotal || 0),
                    reservation.currency
                  )
                }}
              </h4>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-3">
        <div v-if="!isAllBooked">
          <h2 class="h6 booking-title">ADD Other Packages :</h2>
        </div>
        <div class="row">
          <div
            v-for="data in ticketContentData?.menus"
            :key="data?.id"
            class="col-md-12"
          >
            <AntiButton
              v-if="
                !ticketStore.ticketItems.some((itemStore) => {
                  return itemStore?.id === data?.id
                })
              "
              ref="target"
              variant="primary"
              class="btn-block mb-3"
              @click="handeAddProduct(data)"
            >
              <!-- {{ data?.button?.label || "Book Now" }} -->
              {{ data?.name }}
            </AntiButton>
          </div>
        </div>
      </div>
      <div
        v-if="reservation.selectedDate?.event?.credit_description"
        class="credit-info"
      >
        <i class="air ai-info-circle mr-1" />
        <span v-html="reservation.selectedDate?.event?.credit_description" />
      </div>
    </div>
  </div>
</template>
