<script setup>
definePageMeta({
  layout: "account",
})
</script>

<template>
  <div class="account-voucher">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-uppercase text-secondary mb-0">My Voucher</h1>
      <div>
        <AntiButton variant="link-alt" class="link-history">
          View History
        </AntiButton>
      </div>
    </div>
    <div class="voucher-redeem">
      <h3 class="mb-0">
        YOU HAVE VOUCHERS <br />
        WAITING TO BE REDEEMED
      </h3>
      <div>
        <AntiButton variant="primary" class="px-5">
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
  </div>
</template>
