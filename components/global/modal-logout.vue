<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "close"): void
}>()

const authApi = useAuth()
</script>

<template>
  <VueFinalModal
    class="modal-membership-change"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper w-100 modal-sm">
      <button class="btn btn-close" @click="emit('close')">
        <i class="ail ai-times" />
      </button>
      <h2 class="font-weight-bold text-secondary text-uppercase">Logout</h2>
      <p>Oh no! You’re leaving... Are you sure?</p>
      <div class="row">
        <div class="col-6">
          <AntiButton
            variant="primary"
            class="btn-block"
            @click="emit('close')"
          >
            Cancel
          </AntiButton>
        </div>
        <div class="col-6">
          <AntiButton
            variant="outline-primary"
            class="btn-block"
            @click="
              () => {
                dataLayer({
                  event: 'click_logout_confirmation',
                  button_click: 'Yes, Log Me Out', // Cancel
                })
                authApi.handleLogout()
              }
            "
          >
            Yes, Log me Out
          </AntiButton>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
