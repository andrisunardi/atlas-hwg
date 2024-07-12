<script setup>
import { useModal } from "vue-final-modal"

import ModalPackageChange from "@/components/global/modal-package-change.vue"
import ModalPackageDuration from "@/components/global/modal-package-duration.vue"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const _membership = useMembership()
const tempSelected = computed(() => _membership.tempSelectMembership)

const route = useRoute()

const selectedPackage = ref(null)
const selectedDuration = ref(null)

const { open: openPackage, close: closePacakge } = useModal({
  component: ModalPackageChange,
  attrs: computed(() => {
    return {
      onClose() {
        closePacakge()
      },
    }
  }),
})

const { open: openDuration, close: closeDurtaion } = useModal({
  component: ModalPackageDuration,
  attrs: computed(() => {
    return {
      onClose() {
        closeDurtaion()
      },
    }
  }),
})

onBeforeMount(() => {
  const getCode = route.query.code
  if (getCode) {
    selectedPackage.value = _membership?.membershipTypeList?.find(
      (x) => x.code === String(getCode)
    )
  }
})
</script>

<template>
  <div>
    <AntiBreadcrumb
      :noRootUrl="true"
      class="mb-0"
      :path="`/account/membership/subscribe`"
    />
    <h1 class="text-uppercase text-secondary">Subscribe Package</h1>
    <div v-if="tempSelected?.code" class="row">
      <div class="col-md-7">
        <div class="subscribe-package mb-3" :class="tempSelected?.code">
          <div class="menu-asset">
            <img
              :src="`/img/membership/gfx-${tempSelected?.code}.svg`"
              class="img-fluid menu-gfx"
              alt="gfx"
            />
          </div>
          <div class="left d-flex align-items-center">
            <div class="check-wrapper mr-3">
              <i class="air ai-check" />
            </div>
            <h2 class="text-uppercase mb-0 mr-3">
              {{ tempSelected?.name }}
            </h2>
          </div>
          <div class="right">
            <AntiButton variant="outline-primary" @click="openPackage">
              Change
            </AntiButton>
          </div>
        </div>
        <div class="subscribe-package mb-3">
          <div class="menu-asset">
            <img
              src="/img/reservation/img_reservation-menu.png"
              class="img-fluid menu-gfx"
              alt="gfx"
            />
          </div>
          <div class="left d-flex align-items-center">
            <div class="check-wrapper mr-3">
              <img
                src="/img/membership/icon_time.svg"
                class="img-fluid"
                alt="icon"
              />
            </div>
            <div>
              <h4 class="text-uppercase mb-0">Duration</h4>
              <p class="font-size-14px mb-0 text-gray-400">
                How long would you like to subscribe
              </p>
            </div>
          </div>
          <div class="right">
            <AntiButton variant="primary" @click="openDuration">
              Pick Duration
            </AntiButton>
          </div>
        </div>
      </div>
      <div class="col-md-5">
        <div class="subscribe-summary">
          <h6 class="text-uppercase">Your Purchase</h6>
          <div class="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h6 class="font-weight-normal text-uppercase mb-0">
                Poseidon Package
              </h6>
              <p class="mb-0 font-size-14px">Weekly</p>
            </div>
            <div>
              <h6 class="text-uppercase">IDR 1.600.000</h6>
            </div>
          </div>
          <div class="d-flex justify-content-between">
            <h6 class="font-weight-normal text-uppercase">Total</h6>
            <h5 class="text-secondary">IDR 1.600.000</h5>
          </div>
        </div>
      </div>
    </div>
    <div class="subscribe-checkout-wrapper">
      <div class="row">
        <div class="offset-md-7 col-md-5">
          <div :class="['subscribe-checkout']">
            <div class="row">
              <div class="col-6">
                <p class="mb-1">Total Payment</p>
                <h6>
                  {{ currencyConverter(20000000, "IDR") }}
                </h6>
              </div>
              <div class="col-6 col-right">
                <AntiButton variant="primary" class-name="btn-block">
                  Subscribe
                </AntiButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
