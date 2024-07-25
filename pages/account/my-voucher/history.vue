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

console.log("listData", listData)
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
                <img
                  :src="item?.template?.icon_url"
                  :width="32"
                  class="img-fluid aspect-square"
                  alt="icon"
                />
              </span>
              {{ item?.template?.name }}
            </h5>
          </div>
          <img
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
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
