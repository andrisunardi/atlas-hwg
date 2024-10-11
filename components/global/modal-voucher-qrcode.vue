<script setup lang="ts">
import VueQrcode from "vue-qrcode"
import { VueFinalModal } from "vue-final-modal"

const { uniqueId, title, description, type, name } = defineProps([
  "uniqueId",
  "title",
  "description",
  "type",
  "name",
])

const emit = defineEmits<{
  (e: "close"): void
}>()

const authApi = useAuth()
const voucherIsredeem = ref(false)
let intervalId: any

const checkVoucherStatus = async () => {
  let checkStatusApi
  if (type === "partner") checkStatusApi = authApi.handleVoucherPartnerStatus
  else checkStatusApi = authApi.handleVoucherStatus

  const statusVoucher = await checkStatusApi(uniqueId)

  if (statusVoucher.status === 400) {
    voucherIsredeem.value = true
    dataLayer({
      event: "use_voucher_success",
      content_variant: name,
    })
    return clearInterval(intervalId)
  }
}

onMounted(() => {
  dataLayer({
    event: "view_qr_code_my_voucher",
  })
  intervalId = setInterval(() => {
    // testInterval()
    checkVoucherStatus()
  }, 5000)
})

onUnmounted(() => {
  return clearInterval(intervalId)
})
</script>

<template>
  <VueFinalModal
    class="modal-membership-change"
    content-class="modal center"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper w-100 modal-md">
      <button class="btn btn-close" @click="emit('close', voucherIsredeem)">
        <i class="ail ai-times" />
      </button>
      <div v-if="!voucherIsredeem">
        <h2 class="font-weight-bold text-secondary text-uppercase">
          {{ title }}
        </h2>
        <p>{{ description }}</p>
        <VueQrcode class="img-fluid" :width="610" :value="uniqueId" />
      </div>
      <div
        v-else
        class="d-flex justify-content-center align-items-center flex-column"
      >
        <NuxtImg
          loading="lazy"
          src="/img/common/check-round.svg"
          :width="75"
          class="img-fluid my-4"
        />
        <h4 class="text-primary text-uppercase">
          Successfully USED the voucher
        </h4>
      </div>
    </div>
  </VueFinalModal>
</template>
