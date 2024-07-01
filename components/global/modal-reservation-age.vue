<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "close"): void
  (e: "confirm"): void
  (e: "opentime"): void
}>()

const router = useRouter()
const { data } = defineProps(["data"])

const isSuperClub = router.currentRoute.value.path.includes("super-club")

const store = useReservation()

const handleConfirm = () => {
  if (data.id) {
    emit("opentime")
  } else emit("confirm")
}
</script>

<template>
  <VueFinalModal
    class="modal-reservation modal-second"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-table modal-sm">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('close')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container">
        <h2 class="h1 text-uppercase text-secondary">
          This section is <br />
          intended for age <br />
          {{ isSuperClub ? "18" : "16" }} AND above
        </h2>
        <p>Are you sure you want to choose this section?</p>
        <div class="row">
          <div class="col-6">
            <AntiButton
              variant="outline-primary"
              class-name="btn-block"
              @click="emit('close')"
            >
              Cancel
            </AntiButton>
          </div>
          <div class="col-6">
            <AntiButton
              variant="primary"
              class-name="btn-block"
              @click="handleConfirm"
            >
              Yes
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
