<script setup>
import { useModal } from "vue-final-modal"
import ModalVoucher from "@/components/global/modal-voucher.vue"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const router = useRouter()
const authApi = useAuth()
const accountInfo = computed(() => authApi.accountInfo)

const getVoucherList = await authApi.getVoucherPartner()

const tempFormVouchers = ref([])
const tempModalData = ref({})

const totalVoucher =
  accountInfo?.value?.current_membership?.membership
    ?.total_redeem_voucher_partner

if (
  accountInfo?.value?.current_membership?.is_voucher_partner_redeemed ||
  totalVoucher <= 0
) {
  await navigateTo("/account/my-voucher")
}

const { open, close } = useModal({
  component: ModalVoucher,
  attrs: computed(() => {
    return {
      data: tempModalData.value,
      selectedForm: tempFormVouchers.value.find(
        (x) => x.voucher_partner_template_id === tempModalData.value.id
      )?.quantity,
      onMinusAmount() {
        minusAmount(tempModalData.value)
      },
      onAddAmount() {
        addAmount(tempModalData.value)
      },
      onClose() {
        dataLayer({
          event: "confirm_voucher",
          content_section: "Activity Voucher",
          content_variant: tempModalData?.value?.name,
          amount: tempFormVouchers.value.find(
            (x) => x.voucher_partner_template_id === tempModalData.value.id
          )?.quantity,
          button_click: "Confirm",
        })
        close()
      },
    }
  }),
})

const openModalVoucher = (data) => {
  dataLayer({
    event: "click_details_my_vouchers",
    content_variant: data?.name,
  })

  tempModalData.value = data
  open()
}

const sumAmount = (data) => {
  let total = 0

  if (data && data.length > 0) {
    data.forEach((el) => {
      if (el?.quantity) total = total + el?.quantity
    })
  }

  return total
}

const minusAmount = (value) => {
  const remainingAmount = tempFormVouchers.value.find(
    (x) => x?.voucher_partner_template_id === value.id
  )

  if (remainingAmount) {
    dataLayer({
      event: "deduct_voucher",
      content_section: "Activity Voucher",
      content_variant: tempModalData?.value?.name,
      amount: "1",
      button_click: "Minus",
    })
    const newTempForm = tempFormVouchers.value.map((item) => {
      if (item.voucher_partner_template_id === value.id) {
        if (item.quantity > 1) return { ...item, quantity: item.quantity - 1 }
      } else return item
    })
    tempFormVouchers.value = newTempForm.filter((el) => el !== undefined)
  }
}

const addAmount = (value) => {
  if (sumAmount(tempFormVouchers.value) < totalVoucher) {
    dataLayer({
      event: "add_voucher",
      content_section: "Activity Voucher",
      content_variant: tempModalData?.value?.name,
      amount: "1",
      button_click: "Add",
    })
    const remainingAmount = tempFormVouchers.value.find(
      (x) => x?.voucher_partner_template_id === value.id
    )
    if (remainingAmount) {
      const newTempForm = tempFormVouchers.value.map((item) => {
        if (item.voucher_partner_template_id === value.id)
          return { ...item, quantity: item.quantity + 1 }
        else return item
      })
      tempFormVouchers.value = newTempForm
    } else {
      tempFormVouchers.value.push({
        name: value.name,
        voucher_partner_template_id: value.id,
        quantity: 1,
      })
    }
  }
}

const submitRedeem = async () => {
  dataLayer({
    event: "click_redeem_proceed",
    button_click: "Redeem",
  })
  const { message, status } = await authApi.handleRedeemVoucher(
    tempFormVouchers.value
  )

  if (status === 200) {
    dataLayer({
      event: "voucher_redeem_success",
      content_variant: tempFormVouchers.value
        .map((voucher) => `${voucher.name} (${voucher.quantity})`)
        .join(", "),
    })
    router.push("/account/my-voucher?redeem=success")
  }
}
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
            @click="submitRedeem"
          >
            <NuxtImg
              loading="lazy"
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
                    <NuxtImg
                      loading="lazy"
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
            <NuxtImg
              loading="lazy"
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
                    @click="minusAmount(item)"
                    class="px-3"
                    :disabled="
                      tempFormVouchers?.find(
                        (x) => x?.voucher_partner_template_id === item?.id
                      )?.quantity === undefined
                    "
                  >
                    -
                  </AntiButton>
                  <div class="value-wrapper">
                    <span>{{
                      tempFormVouchers?.find(
                        (x) => x?.voucher_partner_template_id === item?.id
                      )?.quantity || 0
                    }}</span>
                  </div>
                  <AntiButton
                    variant="outline-primary"
                    @click="addAmount(item)"
                    class="px-3"
                    :disabled="sumAmount(tempFormVouchers) >= totalVoucher"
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
            <li>
              Maximum total of ({{ totalVoucher }}) vouchers can be redeemed.
            </li>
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
