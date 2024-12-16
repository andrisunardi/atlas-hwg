<script setup>
import moment from "moment-timezone"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const route = useRoute()
const authApi = useAuth()
const accountInfo = computed(() => authApi.accountInfo)

const MyVoucherList = await authApi.getMyVoucher()
const MyVoucherPartnerList = await authApi.getMyVoucherPartner()

if (!accountInfo.value.current_membership)
  await navigateTo("/account/my-reservation")

onMounted(() => {
  if (route?.query?.redeem === "success") {
    useNuxtApp()?.$toast["success"](
      `<b>REDEEM VOUCHER SUCCESS</b>\nPLEASE ENJOY THE UNFORGETTABLE EXPERIENCE `
    )
  }
})
</script>

<template>
  <div class="account-voucher">
    <AntiBreadcrumb
      class="pb-3 breadcrumb-account"
      :noRootUrl="true"
      :path="`/account/my-voucher`"
    />
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-uppercase text-secondary mb-0">My Voucher</h1>
      <nuxt-link href="/account/my-voucher/history">
        <AntiButton variant="link-alt" class="link-history d-none d-md-block">
          Voucher History
        </AntiButton>
        <button class="btn p-0 d-md-none">
          <NuxtImg
            loading="lazy"
            src="/img/common/img_history.svg"
            class="img-fluid"
            alt="history"
          />
        </button>
      </nuxt-link>
    </div>
    <div
      v-if="
        accountInfo?.current_membership &&
        !accountInfo?.current_membership?.is_voucher_partner_redeemed
      "
      class="voucher-redeem mb-3"
    >
      <h3 class="mb-md-0">
        YOU HAVE VOUCHERS <br />
        WAITING TO BE REDEEMED
      </h3>
      <div>
        <AntiButton
          link="/account/my-voucher/redeem-voucher"
          variant="primary"
          class="px-5 btn-block"
          @click="
            () => {
              dataLayer({
                event: 'click_redeem_waiting',
              })
            }
          "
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
    <div>
      <div v-if="MyVoucherPartnerList.length > 0">
        <div class="row voucher-list">
          <div
            v-for="(item, i) in MyVoucherPartnerList"
            class="col-md-6"
            :key="i"
          >
            <div class="voucher-item mb-3">
              <div class="item-wrapper">
                <h5 class="text-uppercase mb-0">
                  <span class="mr-2">
                    <NuxtImg
                      loading="lazy"
                      :src="item?.template?.icon_url"
                      :width="32"
                      class="img-fluid aspect-square"
                      alt="icon"
                    />
                  </span>
                  {{ item?.template?.name }}
                </h5>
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
                    <p
                      class="mb-0 text-gray-600 font-size-14px text-truncate-oneline"
                    >
                      {{ item?.template?.short_description }}
                    </p>
                    <p
                      class="mb-0 text-gray-600 font-weight-bold font-size-12px text-uppercase"
                    >
                      Valid until:
                      {{ moment(item?.end_date).format("DD MMM YYYY") }}
                    </p>
                  </div>
                  <div class="ml-1">
                    <AntiButton
                      variant="outline-primary"
                      className="text-nowrap"
                      :link="`/account/my-voucher/activate-voucher/partner/${item.id}`"
                      @click="
                        () => {
                          dataLayer({
                            event: 'click_use_now',
                            content_variant: item?.template?.name,
                          })
                        }
                      "
                    >
                      Use Now
                    </AntiButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="MyVoucherList.length > 0 && MyVoucherPartnerList.length > 0"
        class="dotted-line"
      />
      <div class="row voucher-list pt-3" v-if="MyVoucherList.length > 0">
        <div v-for="(item, i) in MyVoucherList" class="col-md-6" :key="i">
          <div class="voucher-item mb-3">
            <div class="item-wrapper">
              <h5 class="text-uppercase mb-0">
                <span class="mr-2">
                  <NuxtImg
                    loading="lazy"
                    :src="item?.template?.icon_url"
                    :width="32"
                    class="img-fluid aspect-square"
                    alt="icon"
                  />
                </span>
                {{ item.template?.name }}
              </h5>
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
                  <p class="mb-0 text-gray-600 font-size-14px">
                    {{ item?.template?.short_description }}
                  </p>
                  <p
                    class="mb-0 text-gray-600 font-weight-bold font-size-12px text-uppercase"
                  >
                    Valid until:
                    {{ moment(item?.end_date).format("DD MMM YYYY") }}
                  </p>
                </div>
                <div>
                  <AntiButton
                    variant="outline-primary"
                    :link="`/account/my-voucher/activate-voucher/general/${item.id}`"
                    @click="
                      () => {
                        dataLayer({
                          event: 'click_use_now',
                          content_variant: item?.template?.name,
                        })
                      }
                    "
                  >
                    Use Now
                  </AntiButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="
        !accountInfo.current_membership &&
        MyVoucherList.length <= 0 &&
        MyVoucherPartnerList.length <= 0
      "
      class="d-flex justify-content-center align-items-center flex-column py-main"
    >
      <h6 class="text-gray-200 text-uppercase text-center">
        YOU HAVE NO VOUCHER YET
      </h6>
      <h2 class="h1 text-gray-400 text-uppercase text-center">
        WAIT NO MORE, <br />
        SUBSCRIBE TO GET YOUR <br />
        VOUCHERS
      </h2>
      <AntiButton
        variant="outline-primary"
        class-name="px-5"
        link="/account/membership"
      >
        Subscribe
      </AntiButton>
    </div>
    <div
      v-if="
        accountInfo.current_membership &&
        MyVoucherPartnerList.length <= 0 &&
        MyVoucherList.length <= 0
      "
      class="d-flex justify-content-center align-items-center flex-column py-main"
    >
      <h6 class="text-gray-200 text-uppercase text-center">
        OH NO, YOU’VE USED ALL OF YOUR VOUCHERS
      </h6>
      <h2 class="h1 text-gray-400 text-uppercase text-center">
        BUT, DONT’ WORRY YOU <br />
        CAN PURCHASE MORE
      </h2>
      <AntiButton
        variant="outline-primary"
        class-name="px-5"
        link="/account/membership"
      >
        Subscribe
      </AntiButton>
    </div>
  </div>
</template>
