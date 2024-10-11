<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const formData = ref({
  cc: "",
  expireDate: "",
  cvv: "",
})

const submitForm = () => {
  console.log("submit", formData.value)
}
</script>

<template>
  <VueFinalModal
    class="modal-reservation"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-lg">
      <div class="container">
        <div class="d-flex align-items-center mb-5">
          <AntiButton variant="" @click="emit('confirm')">
            <i class="air ai-arrow-left" />
          </AntiButton>
          <h2 class="h1 modal-title mb-0">Add Credit Card</h2>
        </div>
        <div class="form-credit">
          <form class="form" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="col-12">
                <label for="cc">Card Number</label>
                <input
                  v-model="formData.cc"
                  type="text"
                  id="cc"
                  name="cc"
                  placeholder="ex: 1234 5678 9012 3456"
                  required
                />
              </div>
              <div class="col-6">
                <label for="expireDate">Expiry Date</label>
                <input
                  v-model="formData.expireDate"
                  type="text"
                  id="expireDate"
                  name="expireDate"
                  placeholder="MM/YYYY"
                  required
                />
              </div>
              <div class="col-6">
                <label for="cvv">CVV</label>
                <div class="position-relative">
                  <input
                    v-model="formData.cvv"
                    name="cvv"
                    id="cvv"
                    placeholder="ex: 123"
                    class="mb-1"
                    required
                  />
                  <i
                    class="air ai-info-circle info-circle"
                    v-tooltip="{
                      triggers: ['hover', 'click'],
                      content: 'Tooltip here lorem.',
                    }"
                  />
                </div>
              </div>
              <div class="col-12">
                <label for="supported">Supported Card</label>
                <div class="supported-card mb-3">
                  <NuxtImg
                    loading="lazy"
                    src="/img/reservation/card/visa.png"
                    alt="Visa"
                    class="img-fluid"
                  />
                  <NuxtImg
                    loading="lazy"
                    src="/img/reservation/card/mastercard.png"
                    alt="Mastercard"
                    class="img-fluid"
                  />
                  <NuxtImg
                    loading="lazy"
                    src="/img/reservation/card/jcb.png"
                    alt="JCB"
                    class="img-fluid"
                  />
                  <NuxtImg
                    loading="lazy"
                    src="/img/reservation/card/american-express.png"
                    alt="American Express"
                    class="img-fluid"
                  />
                </div>
              </div>
              <div class="col-12">
                <AntiButton variant="primary" class-name="btn-block">
                  Continue
                </AntiButton>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
