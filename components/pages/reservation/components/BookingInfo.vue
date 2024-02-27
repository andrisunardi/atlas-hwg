<script setup lang="ts">
import dayjs from "dayjs"

import { currencyConverter } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const {
  selectedDate,
  selectedSection,
  selectedSpot,
  selectedPackage,
  currency,
} = defineProps<{
  selectedDate?: any
  selectedSection?: any
  selectedSpot?: any
  selectedPackage?: any
  currency?: any
}>()

const [target, anim] = useScrollAnim("fadeInUp")
</script>

<template>
  <div :class="['booking-info', anim(12)]" ref="target">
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
          <img
            src="/img/reservation/img_reservation-location.svg"
            alt="location"
            class="img-fluid"
          />
          <p class="mb-0">Atlas Beach Club</p>
        </div>
        <div v-if="selectedDate.date" class="place-time-item">
          <img
            src="/img/reservation/img_reservation-calendar.svg"
            alt="calendar"
            class="img-fluid"
          />
          <p class="mb-0">
            {{ dayjs(selectedDate.date).format("ddd, DD MMMM YYYY") }}
          </p>
        </div>
        <div v-if="selectedSection.selectedPrice" class="place-time-item">
          <img
            src="/img/reservation/img_reservation-time.svg"
            alt="calendar"
            class="img-fluid"
          />
          <p class="mb-0">
            ({{
              convertTo12HourFormat(
                selectedSection.selectedPrice.group.start_time
              )
            }}
            -
            {{
              convertTo12HourFormat(
                selectedSection.selectedPrice.group.end_time
              )
            }})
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
          class="btn d-flex p-0"
          v-tooltip="{
            triggers: ['hover', 'click'],
            content:
              'The currency conversion is an approximation; the exact charge depends on the current exchange rate.',
          }"
        >
          <h6 class="mb-0 text-secondary">ESTIMATED PRICE</h6>
          <img
            src="/img/common/img_icon-info-round.svg"
            class="img-fluid ml-2"
            alt="info"
          />
        </button>
      </div>
      <div v-if="selectedSection.id">
        <div
          v-if="selectedSection.selectedPrice.price"
          class="booking-total mb-3"
        >
          <h5 class="font-weight-normal mb-0">Subtotal</h5>
          <h4 class="mb-0 subtotal">
            {{
              currencyConverter(
                selectedSection.selectedPrice.price +
                  parseInt(selectedPackage.price || 0),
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
    </div>
  </div>
</template>
