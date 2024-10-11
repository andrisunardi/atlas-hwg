<script setup lang="ts">
import moment from "moment-timezone"

import { currencyConverter } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const {
  selectedDate,
  selectedSection,
  selectedSpot,
  selectedTime,
  selectedPackage,
} = defineProps<{
  selectedDate?: any
  selectedSection?: any
  selectedSpot?: any
  selectedTime?: any
  selectedPackage?: any
  currency?: any
}>()

const [target, anim] = useScrollAnim("fadeInUp")

const page = usePage()
const outlet_id = page.getOutletId
</script>

<template>
  <div
    :class="['booking-info d-none d-lg-block', anim(12)]"
    ref="target"
    id="summary"
  >
    <h6 class="booking-title mb-0">Your Booking</h6>
    <!-- ********** State when the booking isn't set yet ********** -->
    <p
      v-if="!selectedDate.date && !selectedSection.id"
      class="font-size-14px text-muted mb-0"
    >
      Your booking summary will show up here after you fill up your visit plan
    </p>
    <!-- ********** State when the booking isn't set yet ********** -->

    <div class="booking-detail">
      <div class="booking-place-time py-3">
        <div class="place-time-item">
          <NuxtImg
            loading="lazy"
            :src="`/img/reservation/icon/location${
              outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
            }.svg`"
            alt="location"
            class="img-fluid"
          />
          <p class="mb-0">
            Atlas
            {{
              outlet_id === BEACH_CLUB_OUTLET_ID ? "Beach Club" : "Super Club"
            }}
          </p>
        </div>
        <div v-if="selectedDate.date" class="place-time-item">
          <NuxtImg
            loading="lazy"
            :src="`/img/reservation/icon/calendar${
              outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
            }.svg`"
            alt="calendar"
            class="img-fluid"
          />
          <div>
            <p class="mb-0">
              {{ moment(selectedDate.date).format("ddd, DD MMMM YYYY") }}
            </p>
            <p
              v-if="selectedDate.event"
              class="mb-0 text-muted text-uppercase font-size-14px"
            >
              Special Performance: {{ selectedDate.event.name }}
            </p>
          </div>
        </div>
        <div v-if="selectedTime.id" class="place-time-item">
          <NuxtImg
            loading="lazy"
            :src="`/img/reservation/img_reservation-time${
              outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
            }.svg`"
            alt="calendar"
            class="img-fluid"
          />

          <p class="mb-0">
            {{ selectedTime.group.name }}
            ({{ convertTo12HourFormat(selectedTime.group.start_time) }}
            -
            {{ convertTo12HourFormat(selectedTime.group.end_time) }})
          </p>
        </div>
      </div>
      <div v-if="selectedSection.id" class="booking-list mb-3">
        <div class="booking-item">
          <div class="col-left w-100">
            <div class="w-100px">
              <AntiRatioImage
                :src="selectedSection.image_url"
                class-name="img-fluid"
                ratio="r-1-1"
                alt="image"
              />
            </div>
            <div class="body-wrapper w-100">
              <p class="font-size-14px text-uppercase mb-1">
                {{ selectedSection.table_section?.name }} (FOR
                {{ selectedSection.maximum_capacity }}
                PEOPLE)
              </p>
              <h5 class="mb-1">
                {{ selectedSection.name }}
                <span v-if="selectedSpot?.name">
                  ({{ selectedSpot?.name }})
                </span>
              </h5>

              <h5 v-if="selectedPackage.name" class="mb-1">
                {{ selectedPackage.name }}
              </h5>
              <!-- <div class="w-100 d-flex justify-content-between">
                <p class="font-size-14px mb-0 d-md-none">
                  {{
                    currencyConverter(
                      selectedSection.selectedPrice.price +
                        parseInt(selectedPackage.price || 0),
                      currency
                    )
                  }}
                </p>
              </div> -->
            </div>
          </div>
        </div>
      </div>
      <div v-if="selectedSection.id" class="d-flex justify-content-end">
        <button
          v-if="currency !== 'IDR'"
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
      <div v-if="selectedTime.id">
        <div v-if="selectedTime.price" class="booking-total mb-3">
          <h5 class="font-weight-normal mb-0">Subtotal</h5>
          <h4 class="mb-0 subtotal">
            {{
              currencyConverter(
                selectedTime.price + parseInt(selectedPackage.price || 0),
                currency
              )
            }}
          </h4>
        </div>
        <!-- <hr class="my-4" />
        <div class="booking-total mb-1">
          <h5 class="font-weight-normal mb-0">Down Payment</h5>
          <h4 class="mb-0">
            {{
              currencyConverter(
                selectedSection.selectedPrice.price +
                  parseInt(selectedPackage.price || 0),
                currency
              )
            }}
          </h4>
        </div>
        <div class="info">
          <p class="mb-0">*Minimum charge/spending</p>
          <p class="mb-0">**Before 10% service fee and 10% tax</p>
        </div> -->
      </div>
      <div v-if="selectedDate?.event?.credit_description" class="credit-info">
        <i class="air ai-info-circle mr-1" />
        <span v-html="selectedDate?.event?.credit_description" />
        <!-- {{ selectedEvent.credit || 100 }}% of your payment will be
                included as credits for your purchases during the event -->
      </div>
    </div>
  </div>
</template>
