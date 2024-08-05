<script setup lang="ts">
import VueQrcode from "vue-qrcode"
import { VueFinalModal } from "vue-final-modal"

const { uniqueId, title, description, type } = defineProps([
  "uniqueId",
  "title",
  "description",
  "type",
])

const emit = defineEmits<{
  (e: "close"): void
}>()

const authApi = useAuth()

const checkVoucherStatus = async () => {
  const checkStatus = await authApi.handleVoucherStatus(uniqueId)

  console.log("checkStatus", checkStatus)
}

onMounted(() => {
  if (type === "account") {
    dataLayer({
      event: "view_qr_code_profile",
    })
  } else if (type === "voucher") {
    dataLayer({
      event: "view_qr_code_my_voucher",
    })
    checkVoucherStatus()
  }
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
      <button class="btn btn-close" @click="emit('close')">
        <i class="ail ai-times" />
      </button>
      <h2 class="font-weight-bold text-secondary text-uppercase">
        {{ title }}
      </h2>
      <p>{{ description }}</p>
      <VueQrcode class="img-fluid" :width="610" :value="uniqueId" />
    </div>
  </VueFinalModal>
</template>
