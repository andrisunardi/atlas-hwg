<script setup>
definePageMeta({
  layout: "account",
  middleware: "auth-protection",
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
    <div class="row voucher-list">
      <div class="col-md-6">
        <div class="voucher-item disabled">
          <div class="item-wrapper">
            <h5 class="text-uppercase mb-0">
              <span class="mr-2">
                <img
                  src="/img/profile/birthday.svg"
                  class="img-fluid"
                  alt="icon"
                />
              </span>
              Birtday Cake (dummy)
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
                <p class="mb-0 text-gray-600 font-size-14px">
                  Free cake on your birthday!
                </p>
                <p
                  class="mb-0 text-gray-600 font-weight-bold font-size-12px text-uppercase"
                >
                  Valid until: 14 Dec 2023
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
