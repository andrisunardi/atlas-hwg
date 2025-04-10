<script setup lang="ts">
import moment from "moment-timezone"
import { currencyConverter } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const [target, anim] = useScrollAnim("fadeInUp")

const reservation = useReservation() // Keep it as an object
const page = usePage()
const outlet_id = page.getOutletId

const route = useRoute()
const isSuperClub = computed(() => route.path.includes("super-club"))
</script>

<template>
  <div
    :class="['booking-info d-none d-lg-block', anim(12)]"
    ref="target"
    id="summary"
  >
    <h2 class="h6 booking-title mb-0">Your Booking</h2>
    <!-- State when the booking isn't set yet -->
    <p
      v-if="!reservation.selectedDate?.date && !reservation.selectedSection?.id"
      class="font-size-14px text-muted mb-0"
    >
      Your booking summary will show up here after you fill up your visit plan
    </p>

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
        <!-- Date display -->
        <div v-if="reservation.selectedDate?.date" class="place-time-item">
          <NuxtImg
            loading="lazy"
            :src="`/img/reservation/icon/calendar${
              isSuperClub ? '-super' : ''
            }.svg`"
            alt="calendar"
            class="img-fluid"
          />
          <div>
            <p class="mb-0">
              {{
                moment(reservation.selectedDate.date).format(
                  "ddd, DD MMMM YYYY"
                )
              }}
            </p>
            <p
              v-if="reservation.selectedDate?.event"
              class="mb-0 text-muted text-uppercase font-size-14px"
            >
              Special Performance: {{ reservation.selectedDate.event.name }}
            </p>
          </div>
        </div>
        <!-- Time display -->
        <div v-if="reservation.selectedTime?.id" class="place-time-item">
          <NuxtImg
            loading="lazy"
            :src="`/img/reservation/img_reservation-time${
              isSuperClub ? '-super' : ''
            }.svg`"
            alt="calendar"
            class="img-fluid"
          />

          <p class="mb-0">
            {{ reservation.selectedTime.name }}
            ({{ convertTo12HourFormat(reservation.selectedTime.start_time) }}
            -
            {{ convertTo12HourFormat(reservation.selectedTime.end_time) }})
          </p>
        </div>
      </div>

      <!-- Section display -->
      <div v-if="reservation.selectedSection?.id" class="booking-list mb-3">
        <div class="booking-item">
          <div class="col-left w-100">
            <div class="w-100px">
              <AntiRatioImage
                :src="reservation.selectedSection.image_url"
                class-name="img-fluid"
                ratio="r-1-1"
                alt="image"
              />
            </div>
            <div class="body-wrapper w-100">
              <p class="font-size-14px text-uppercase mb-1">
                {{ reservation.selectedSection.table_section?.name }} (FOR
                {{ reservation.selectedSection.maximum_capacity }}
                PEOPLE)
              </p>
              <h5 class="mb-1">
                {{ reservation.selectedSection.name }}
                <span v-if="reservation.selectedSpot?.name">
                  ({{ reservation.selectedSpot?.name }})
                </span>
              </h5>

              <h5 v-if="reservation.selectedPackage?.name" class="mb-1">
                {{ reservation.selectedPackage.name }}
              </h5>
            </div>
          </div>
        </div>
      </div>

      <!-- Estimated price and subtotal display -->
      <div
        v-if="reservation.selectedSection?.id"
        class="d-flex justify-content-end"
      >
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
      <div v-if="reservation.selectedTime?.id">
        <div v-if="reservation.selectedTime?.price" class="booking-total mb-3">
          <h5 class="font-weight-normal mb-0">Subtotal</h5>
          <h4 class="mb-0 subtotal">
            {{
              currencyConverter(
                reservation.selectedTime.price +
                  parseInt(reservation.selectedPackage?.price || 0),
                reservation.currency
              )
            }}
          </h4>
        </div>
      </div>

      <!-- Event credit description -->
      <div
        v-if="
          reservation.selectedDate?.event?.credit_description ||
          reservation.selectedDate?.event?.credit
        "
        class="credit-info mt-3"
      >
        <i class="air ai-info-circle mr-1" />
        <span v-html="reservation.selectedDate?.event?.credit_description" />
        <span
          v-if="
            !reservation.selectedDate?.event?.credit_description &&
            reservation.selectedDate?.event?.credit
          "
        >
          Your payment is {{ reservation?.selectedDate?.event?.credit }}%
          credited during your visit.
        </span>
      </div>
    </div>
  </div>
</template>
