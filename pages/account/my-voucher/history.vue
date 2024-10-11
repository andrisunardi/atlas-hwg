<script setup>
import moment from "moment-timezone"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const authApi = useAuth()

const MyVoucherHistoryList = await authApi.getVoucherHistory()
const MyVoucherPartnerHistoryList = await authApi.getVoucherPartnerHistory()

const listData = [...MyVoucherHistoryList, ...MyVoucherPartnerHistoryList]

onMounted(() => {
  dataLayer({
    event: "view_voucher_history",
  })
})
</script>

<template>
  <div class="account-voucher">
    <AntiBreadcrumb
      class="pb-3 breadcrumb-account"
      :noRootUrl="true"
      :path="`/account/my-voucher/history`"
    />
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-uppercase text-secondary mb-0">Voucher History</h1>
    </div>
    <div v-if="listData" class="row voucher-list">
      <div v-for="(item, i) in listData" class="col-md-6" :key="i">
        <div class="voucher-item disabled mb-3">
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
                  v-if="item?.used_at"
                  class="mb-0 text-gray-600 font-weight-bold font-size-12px text-uppercase"
                >
                  Used at:
                  {{ moment(item?.used_at).format("DD MMM YYYY") }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="listData.length <= 0"
      class="d-flex justify-content-center align-items-center flex-column py-main"
    >
      <h6 class="text-gray-200 text-uppercase text-center">
        YOU HAVEN’t USE ANY VOUCHER YET
      </h6>
      <h2 class="h1 text-gray-400 text-uppercase text-center">
        USE YOUR VOUCHER AND <br />
        ENJOY A Good Time at <br />
        ATLAS BEACH CLUB
      </h2>
      <AntiButton
        variant="outline-primary"
        class-name="px-5"
        link="/account/my-voucher"
      >
        My Voucher
      </AntiButton>
    </div>
  </div>
</template>
