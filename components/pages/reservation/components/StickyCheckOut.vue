<script setup lang="ts">
import { currencyConverter } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const {
  dateActive,
  sectionActive,
  selectedSection,
  selectedPackage,
  formData,
  currency,
  submitForm,
} = defineProps<{
  dateActive?: any
  sectionActive?: any
  selectedSection?: any
  selectedPackage?: any
  currency?: any
  formData?: any
  submitForm?: any
}>()

const [target, anim] = useScrollAnim("fadeInUp")

const isFormExist = () => {
  if (
    formData.name &&
    formData.mobileNumber &&
    formData.email &&
    formData.nationality
  )
    return true
  else false
}
</script>
<template>
  {{ formData }}
  <div
    v-if="dateActive && sectionActive && isFormExist()"
    class="sticky-checkout"
    ref="target"
  >
    <div class="container-fluid">
      <div class="row">
        <div class="offset-lg-8 col-lg-4">
          <div :class="['checkout-wrapper', anim(1)]">
            <div class="row">
              <div class="col-7">
                <p class="mb-1">Subtotal</p>
                <h4>
                  {{
                    currencyConverter(
                      selectedSection.selectedPrice.price +
                        parseInt(selectedPackage.price || 0),
                      currency
                    )
                  }}
                </h4>
                <!-- <p class="font-size-12px mb-0">
                  Subtotal
                  {{
                    currencyConverter(
                      selectedSection.selectedPrice.price +
                        parseInt(selectedPackage.price || 0),
                      currency
                    )
                  }}
                </p> -->
              </div>
              <div class="col-5 col-right">
                <AntiButton
                  variant="primary"
                  class-name="btn-block"
                  @click="submitForm"
                >
                  Check Out
                </AntiButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
