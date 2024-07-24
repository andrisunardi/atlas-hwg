<script setup>
import { useModal } from "vue-final-modal"
import ModalVoucher from "@/components/global/modal-voucher.vue"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const authApi = useAuth()
const accountInfo = computed(() => authApi.accountInfo)

const getVoucherList = await authApi.getVoucherPartner()

const tempFormVouchers = ref({})
const tempModalData = ref({})

const totalVoucher =
  accountInfo?.value?.current_membership?.membership
    ?.total_redeem_voucher_partner

const { open, close } = useModal({
  component: ModalVoucher,
  attrs: computed(() => {
    return {
      data: tempModalData.value,
      selectedForm: tempFormVouchers.value[tempModalData.value.code],
      onMinusAmount() {
        minusAmount(tempModalData.value.code)
      },
      onAddAmount() {
        addAmount(tempModalData.value.code)
      },
      onClose() {
        close()
      },
    }
  }),
})

const openModalVoucher = (data) => {
  tempModalData.value = data
  open()
}

const sumAmount = (object) => {
  return Object.values(object).reduce((sum, value) => sum + value, 0)
}

const minusAmount = (code) => {
  if (tempFormVouchers.value[code] > 0)
    tempFormVouchers.value[code] = tempFormVouchers.value[code] - 1
}

const addAmount = (code) => {
  if (sumAmount(tempFormVouchers.value) < totalVoucher)
    tempFormVouchers.value[code] = tempFormVouchers.value[code] + 1
}

onMounted(() => {
  const result = {}

  getVoucherList.forEach((item) => {
    result[item.code] = 0
  })

  tempFormVouchers.value = result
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
        <h4 class="mb-md-0">
          Please select a total <br class="d-md-none" />
          of ({{ totalVoucher }}) vouchers
        </h4>
        <div class="selected-voucher mr-2">
          <h4 class="mb-0 text-gray-500">
            {{ sumAmount(tempFormVouchers) }}/{{ totalVoucher }}
          </h4>
        </div>
        <div>
          <AntiButton
            variant="primary"
            class="px-5"
            :disabled="sumAmount(tempFormVouchers) < totalVoucher"
          >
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
        <div
          class="progress-bar"
          :style="{
            width: `${(sumAmount(tempFormVouchers) / totalVoucher) * 100}%`,
          }"
        />
      </div>
    </div>
    <div class="dotted-line" />
    <div class="row">
      <div class="col-md-6">
        <div class="voucher-list">
          <div
            v-for="item in getVoucherList"
            class="voucher-item mb-4"
            :key="item.id"
          >
            <div class="item-wrapper">
              <div class="d-flex justify-content-between">
                <h5 class="text-uppercase mb-0">
                  <span class="mr-2">
                    <img
                      :src="item?.icon_url"
                      :width="32"
                      class="img-fluid aspect-square"
                      alt="icon"
                    />
                  </span>
                  {{ item.name }}
                </h5>
                <AntiButton variant="link" @click="openModalVoucher(item)">
                  Details
                </AntiButton>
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
                  <AntiButton
                    variant="outline-primary"
                    @click="minusAmount(item.code)"
                    :disabled="!tempFormVouchers[item.code]"
                    class="px-3"
                  >
                    -
                  </AntiButton>
                  <div class="value-wrapper">
                    <span>{{ tempFormVouchers[item.code] }}</span>
                  </div>
                  <AntiButton
                    variant="outline-primary"
                    @click="addAmount(item.code)"
                    class="px-3"
                  >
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
