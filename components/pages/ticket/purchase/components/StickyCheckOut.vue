<script setup lang="ts">
import { currencyConverter } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const props = defineProps<{
  submitForm?: any
}>()

const [target, anim] = useScrollAnim("fadeInUp")

// Keep useReservation as a reactive object without destructuring
const ticketStore = useTicket()

const reservation = useReservation()
</script>

<template>
  <div
    class="sticky-checkout"
    ref="target"
    v-if="ticketStore.ticketItems.length > 0"
  >
    <div class="container-fluid">
      <div :class="['checkout-wrapper', anim(1)]">
        <div class="row row-4">
          <div class="col-6">
            <p class="mb-1">Total</p>
            <h4 class="text-nowrap">
              {{
                currencyConverter(
                  parseInt(ticketStore?.totalPrice?.price || 0),
                  reservation.currency
                )
              }}
            </h4>
          </div>
          <div class="col-6 col-right">
            <AntiButton
              variant="primary"
              class-name="btn-block text-nowrap"
              @click="props.submitForm"
              :disabled="ticketStore.isLoading"
              :class="ticketStore.isLoading ? 'loading' : ''"
            >
              Check Out
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
