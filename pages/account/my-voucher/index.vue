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
      :path="`/account/my-voucher`"
    />
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-uppercase text-secondary mb-0">My Voucher</h1>
      <nuxt-link href="/account/my-voucher/history">
        <AntiButton variant="link-alt" class="link-history d-none d-md-block">
          Voucher History
        </AntiButton>
        <button class="btn p-0 d-md-none">
          <img
            src="/img/common/img_history.svg"
            class="img-fluid"
            alt="history"
          />
        </button>
      </nuxt-link>
    </div>
    <div class="voucher-redeem">
      <h3 class="mb-md-0">
        YOU HAVE VOUCHERS <br />
        WAITING TO BE REDEEMED
      </h3>
      <div>
        <AntiButton
          link="/account/my-voucher/redeem-voucher"
          variant="primary"
          class="px-5"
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
    <div class="dotted-line" />
    <div class="row voucher-list">
      <div class="col-md-6">
        <div class="voucher-item">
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
              <div>
                <AntiButton
                  variant="outline-primary"
                  link="/account/my-voucher/activate-voucher/dummy"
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
</template>
