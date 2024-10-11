<script setup>
import moment from "moment"
import { useModal } from "vue-final-modal"

import ModalPackageChange from "@/components/global/modal-package-change.vue"
import ModalPackageDuration from "@/components/global/modal-package-duration.vue"
import { handleValidMembershipDate } from "@/utils/Utils"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const authApi = useAuth()
const _membership = useMembership()

const membershipData = await _membership.getMembershipList()
const membershipStatus = await _membership.getSubscribedMembership()

if (membershipStatus.staus === 200 && !membershipStatus.is_extend) {
  await navigateTo("/account/membership")
}

const membershipDuration = ref(null)
const accountInfo = computed(() => authApi.accountInfo)
const tempSelected = computed(() => _membership.tempSelectMembership)
const tempDuration = computed(() => _membership.tempSelectDuration)

const currentExp = accountInfo?.value?.current_membership?.end

const { open: openPackage, close: closePacakge } = useModal({
  component: ModalPackageChange,
  attrs: computed(() => {
    return {
      data: membershipData,
      onClose(val) {
        if (val === "selected") {
          dataLayer({
            event: "click_keep_my_package",
          })
        }
        closePacakge()
      },
    }
  }),
})

const { open: openDuration, close: closeDurtaion } = useModal({
  component: ModalPackageDuration,
  attrs: computed(() => {
    return {
      selectedPackage: tempSelected?.value?.name,
      data: membershipDuration.value,
      onClose() {
        closeDurtaion()
      },
    }
  }),
})

const handleOpenDuration = () => {
  dataLayer({
    event: "click_pick_duration",
    content_variant: tempSelected?.value?.name,
    button_click: "Pick Duration",
  })
  openDuration()
}

const handleSubscribeDataLayer = () => {
  dataLayer({ ecommerce: null }) // Clear the previous ecommerce object.
  dataLayer({
    event: "click_subscribe",
    content_variant: tempSelected?.value?.name,
    content_duration: tempDuration?.value?.duration_text,
    button_click: "Subscribe",
    ecommerce: {
      currency: "IDR",
      value: tempDuration?.value?.price, //'without quotation mark & plain number without 1000 separator',
      userEmail: accountInfo.value?.email,
      items: [
        {
          item_id: "001",
          item_name: tempSelected?.value?.name,
          affiliation: "Atlas Beach Club",
          coupon: "None",
          currency: "IDR",
          discount: "None", //'without quotation mark',
          index: 1, //'increase for each item in list',
          item_brand: "Atlas Beach Club",
          item_list_id: "subscribe_from_membership",
          item_list_name: "Subscribe From Membership",
          item_variant: tempSelected?.value?.name,
          price: tempDuration?.value?.price, //'without quotation mark & plain number without 1000 separator',
          quantity: 1, //'without quotation mark'
        },
      ],
    },
  })
}

watchEffect(async () => {
  if (tempSelected.value.id) {
    const getSelectedDuration = await _membership.getMembershipDuration(
      tempSelected.value.id
    )

    if (getSelectedDuration) {
      membershipDuration.value = getSelectedDuration
      if (getSelectedDuration && getSelectedDuration.length <= 1)
        _membership.handleSelectDuration(getSelectedDuration[0])
    }
  }
})

onMounted(async () => {
  if (!tempSelected.value.code) {
    _membership.handleSelectMembership(membershipData[0])
  }

  if (accountInfo?.value?.current_membership) {
    _membership.handleSelectDuration(
      accountInfo?.value?.current_membership?.membership
    )
  }
})
</script>

<template>
  <div>
    <AntiBreadcrumb
      :noRootUrl="true"
      class="mb-0 breadcrumb-account"
      :path="`/account/membership/subscribe`"
    />
    <h1 class="text-uppercase text-secondary mb-4">
      {{
        accountInfo?.current_membership
          ? "Extend Membership"
          : "Subscribe Package"
      }}
    </h1>
    <div v-if="tempSelected?.code" class="row">
      <div class="col-md-7">
        <div class="subscribe-package mb-3" :class="tempSelected?.code">
          <div class="menu-asset">
            <NuxtImg
              loading="lazy"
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
            <AntiButton
              variant="outline-primary"
              @click="
                () => {
                  dataLayer({
                    event: 'change_subscribed_package_click',
                    content_title: 'Subscribe Package',
                    content_variant: tempSelected?.name,
                    button_click: 'Change',
                  })
                  openPackage()
                }
              "
            >
              Change
            </AntiButton>
          </div>
        </div>
        <div
          class="subscribe-package mb-3"
          :class="tempDuration.price ? 'AP' : ''"
        >
          <div class="menu-asset">
            <NuxtImg
              loading="lazy"
              src="/img/reservation/img_reservation-menu.png"
              class="img-fluid menu-gfx"
              alt="gfx"
            />
          </div>
          <div class="left d-flex align-items-center">
            <div class="check-wrapper mr-3">
              <i v-if="tempDuration.price" class="air ai-check" />
              <NuxtImg
                loading="lazy"
                v-else
                src="/img/membership/icon_time.svg"
                class="img-fluid"
                alt="icon"
              />
            </div>
            <div v-if="!tempDuration.price">
              <h4 class="text-uppercase mb-0">Duration</h4>
              <p class="font-size-14px mb-0 text-gray-400">
                How long would you like to subscribe
              </p>
            </div>
            <div v-if="tempDuration.price" class="text-white">
              <p class="mb-0 text-uppercase">Duration</p>
              <h5
                v-if="tempDuration.duration_text"
                class="font-weight-bold text-uppercase"
              >
                {{ tempDuration.duration_text }}
              </h5>
              <p class="mb-0 text-uppercase">Valid Until:</p>
              <h6 v-if="tempDuration.duration" class="mb-0 text-uppercase">
                {{
                  handleValidMembershipDate(
                    tempDuration.duration,
                    currentExp
                  ).format("DD MMMM YYYY")
                }}
              </h6>
            </div>
          </div>
          <div
            v-if="membershipDuration && membershipDuration.length > 1"
            class="right"
          >
            <AntiButton
              v-if="!tempDuration.price"
              variant="primary"
              @click="handleOpenDuration"
            >
              Choose
            </AntiButton>
            <AntiButton
              v-if="tempDuration.price"
              variant="outline-primary"
              @click="handleOpenDuration"
            >
              Change
            </AntiButton>
          </div>
        </div>
      </div>
      <div class="col-md-5">
        <div
          v-if="tempSelected.id && tempDuration?.price"
          class="subscribe-summary"
        >
          <h6 class="text-uppercase">Your Purchase</h6>
          <div class="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h6
                v-if="tempSelected.name"
                class="font-weight-normal text-uppercase mb-0"
              >
                {{ tempSelected.name }}
              </h6>
              <p v-if="tempDuration.duration_text" class="mb-0 font-size-14px">
                {{ tempDuration.duration_text }}
              </p>
            </div>
            <div>
              <h6 v-if="tempDuration.price" class="text-uppercase">
                IDR{{ formatPrice(tempDuration.price) }}
              </h6>
            </div>
          </div>
          <div v-if="tempDuration.price" class="d-flex justify-content-between">
            <h6 class="font-weight-normal text-uppercase">Total</h6>
            <h5 class="text-secondary">
              IDR{{ formatPrice(tempDuration.price) }}
            </h5>
          </div>
        </div>
      </div>
    </div>
    <div v-if="tempDuration?.price" class="subscribe-checkout-wrapper">
      <div class="row">
        <div class="offset-md-7 col-md-5">
          <div :class="['subscribe-checkout']">
            <div class="row">
              <div class="col-6">
                <p class="mb-1">Total Payment</p>
                <h6>
                  IDR{{
                    tempDuration?.price && formatPrice(tempDuration?.price)
                  }}
                </h6>
              </div>
              <div class="col-6 col-right">
                <AntiButton
                  variant="primary"
                  class-name="btn-block"
                  link="/account/membership/subscribe/confirm"
                  @click="handleSubscribeDataLayer"
                >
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
