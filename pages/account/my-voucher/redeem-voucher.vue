<script setup>
import { useModal } from "vue-final-modal"
import ModalVoucher from "@/components/global/modal-voucher.vue"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const { open, close } = useModal({
  component: ModalVoucher,
  attrs: computed(() => {
    return {
      onClose() {
        close()
      },
    }
  }),
})
</script>

<template>
  <div class="account-voucher">
    <AntiBreadcrumb
      class="pb-3"
      :noRootUrl="true"
      :path="`/account/my-voucher/redeem-voucher`"
    />
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-uppercase text-secondary mb-0">Redeem Voucher</h1>
    </div>
    <div>
      <div class="voucher-redeem alt">
        <h3 class="mb-0">Please select a total of (4) vouchers</h3>
        <div>
          <h3 class="mb-0 text-gray-500">0/4</h3>
        </div>
        <div>
          <AntiButton link="/account/my-voucher" variant="primary" class="px-5">
            <img
              src="/img/profile/btn-voucher.svg"
              class="img-fluid mr-2"
              alt="voucher"
            />
            <span>Redeem</span>
          </AntiButton>
        </div>
      </div>
      <div class="voucher-progress">
        <div class="progress-bar" />
      </div>
    </div>
    <div class="dotted-line" />
    <div class="row">
      <div class="col-md-6">
        <div class="voucher-list mb-4">
          <div class="voucher-item">
            <div class="item-wrapper">
              <div class="d-flex justify-content-between">
                <h5 class="text-uppercase mb-0">
                  <span class="mr-2">
                    <img
                      src="/img/profile/birthday.svg"
                      class="img-fluid"
                      alt="icon"
                    />
                  </span>
                  Birtday Cake
                </h5>
                <AntiButton variant="link" @click="open"> Details </AntiButton>
              </div>
            </div>
            <img
              src="/img/profile/voucher-dashed.jpg"
              class="img-fluid img-dashed"
              alt="dashed"
            />
            <div class="item-wrapper">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <p class="mb-0 text-gray-600">Amount of voucher</p>
                </div>
                <div class="d-flex gap-4">
                  <AntiButton variant="outline-primary" class="px-3">
                    -
                  </AntiButton>
                  <div class="value-wrapper">
                    <span>1</span>
                  </div>
                  <AntiButton variant="outline-primary" class="px-3">
                    +
                  </AntiButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="redeem-tnc mb-4">
          <h6>Terms & Conditions</h6>
          <ol>
            <li>
              This redeemable voucher for the specified activity is valid from
              the date of redeem until the expiration date of your membership
              package.
            </li>
            <li>Each voucher can be redeemed more than (1).</li>
            <li>Maximum total of (4) vouchers can be redeemed.</li>
            <li>
              Redemption of this voucher is subject to availability, and booking
              in advance is highly recommended
            </li>
          </ol>
        </div>
      </div>
    </div>
  </div>
</template>
