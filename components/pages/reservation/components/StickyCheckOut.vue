<script setup lang="ts">
import { currencyConverter } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const props = defineProps<{
  submitForm?: any
}>()

const [target, anim] = useScrollAnim("fadeInUp")

// Keep useReservation as a reactive object without destructuring
const reservation = useReservation()
</script>

<template>
  <div
    v-if="reservation.dateActive && reservation.sectionActive"
    class="sticky-checkout"
    ref="target"
  >
    <div class="container-fluid">
      <div :class="['checkout-wrapper', anim(1)]">
        <div class="row row-4">
          <div class="col-6">
            <p class="mb-1">Subtotal</p>
            <h4 class="text-nowrap">
              {{
                currencyConverter(
                  reservation.selectedTime.price +
                    parseInt(reservation.selectedPackage?.price || 0),
                  reservation.currency
                )
              }}
            </h4>
          </div>
          <div class="col-6 col-right">
            <AntiButton
              variant="primary"
              class-name="btn-block text-nowrap"
              :disabled="reservation.isLoading"
              :class="reservation.isLoading ? 'loading' : ''"
              @click="props.submitForm"
            >
              Check Out
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
