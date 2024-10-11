<script setup>
import moment from "moment-timezone"
import { useModal } from "vue-final-modal"
import ModalVoucherQrcode from "@/components/global/modal-voucher-qrcode.vue"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const authApi = useAuth()
const route = useRoute()
const type = route.params.slug[0]
const slug = route.params.slug[1]

const data = await authApi.getMyVoucherDetail(slug, type)

// if (data?.status === 2) {
//   await navigateTo("/account/my-voucher")
// }

const { open, close } = useModal({
  component: ModalVoucherQrcode,
  attrs: computed(() => {
    return {
      uniqueId: data?.code,
      name: data?.template?.name,
      title: "VOUCHER QR CODE",
      description: "Show the code below to the receptionist",
      type: type,
      onClose(isRedeem) {
        close()
        if (isRedeem) navigateTo("/account/my-voucher")
      },
    }
  }),
})
</script>

<template>
  <div>
    <AntiBreadcrumb
      class="pb-3"
      :noRootUrl="true"
      :path="`/account/my-voucher/activate-voucher`"
    />
    <div class="activate-voucher">
      <div class="activate-body">
        <NuxtImg
          loading="lazy"
          class="gfx-voucher"
          src="/img/profile/gfx/gfx-active-voucher.png"
          alt="gfx"
        />
        <div class="icon-wrapper d-none d-md-block">
          <NuxtImg
            loading="lazy"
            :src="data?.template?.icon_url"
            :width="32"
            class="aspect-square"
            alt="icon"
          />
        </div>
        <div class="content-wrapper w-100">
          <div class="d-md-flex justify-content-between mb-3">
            <div class="d-flex align-items-center mb-3 mb-md-1">
              <div class="icon-wrapper d-md-none">
                <NuxtImg
                  loading="lazy"
                  :src="data?.template?.icon_url"
                  :width="32"
                  class="aspect-square mr-2"
                  alt="icon"
                />
              </div>
              <h4 class="text-uppercase text-secondary mb-0">
                {{ data?.template?.name }}
              </h4>
            </div>
            <!-- <div class="remaining-voucher">
              <span>Remaining Voucher: 2 Times (dummy)</span>
            </div> -->
          </div>
          <p
            class="mb-2 text-gray-400 font-weight-bold text-uppercase font-size-12px"
          >
            Valid until: {{ moment(data?.end_date).format("DD MMM YYYY") }}
          </p>
          <div class="row">
            <div
              v-if="data?.template?.description"
              class="col-md-5 mb-3 mb-md-0"
            >
              <h6 class="text-uppercase text-gray-600">Description</h6>
              <div
                class="mb-0 text-gray-600 font-size-14px"
                v-html="data?.template?.description"
              />
            </div>
            <div v-if="data?.template?.terms_and_conditions" class="col-md-5">
              <h6 class="text-uppercase text-gray-600">Terms & Conditions</h6>
              <div
                class="mb-0 text-gray-600 font-size-14px"
                v-html="data?.template?.terms_and_conditions"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="activate-footer">
        <p>Show the code below to the receptionist</p>
        <div class="voucher-code-wrapper">
          <div class="mb-2 mb-md-0">
            <p class="font-size-12px text-primary text-uppercase mb-1">
              Voucher Code
            </p>
            <h2 class="mb-0 text-secondary">{{ data?.code }}</h2>
          </div>
          <div>
            <AntiButton
              variant="outline-primary"
              className="btn-block"
              @click="
                () => {
                  dataLayer({
                    event: 'show_qr_my_voucher',
                    button_click: 'Show QR',
                    content_section: 'My Vouchers Section',
                  })
                  open()
                }
              "
            >
              Show QR
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
