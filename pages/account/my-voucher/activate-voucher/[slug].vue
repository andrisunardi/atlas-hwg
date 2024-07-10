<script setup>
definePageMeta({
  layout: "account",
  middleware: "auth-protection",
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
        <img
          class="gfx-voucher"
          src="/img/profile/gfx/gfx-active-voucher.png"
          alt="gfx"
        />
        <div class="icon-wrapper">
          <img src="/img/profile/birthday.svg" alt="birthday" />
        </div>
        <div class="content-wrapper w-100">
          <div class="d-flex justify-content-between">
            <h4 class="text-uppercase text-secondary mb-1">Birthday Cake</h4>
            <div class="remaining-voucher">
              <span>Remaining Voucher: 2 Times</span>
            </div>
          </div>
          <p
            class="mb-2 text-gray-400 font-weight-bold text-uppercase font-size-12px"
          >
            Valid until: 14 Dec 2023
          </p>
          <div class="row">
            <div class="col-5">
              <h6 class="text-uppercase text-gray-600">Description</h6>
              <p class="mb-0 text-gray-600 font-size-14px">
                This voucher can be used to:
              </p>
              <ul class="pl-3 text-gray-600 font-size-14px">
                <li>Surf Lessons</li>
                <li>Surf Lessons</li>
                <li>Surf Lessons</li>
              </ul>
            </div>
            <div class="col-5">
              <h6 class="text-uppercase text-gray-600">Terms & Conditions</h6>
              <ol class="pl-3 text-gray-600 font-size-14px">
                <li>This voucher is valid for one-time use only.</li>
                <li>Expires on the date indicated.</li>
                <li>Cancellation: Non-refundable once redeemed.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
      <div class="activate-footer">
        <p>Show the code below to the receptionist</p>
        <div class="voucher-code-wrapper">
          <div>
            <p class="font-size-12px text-primary text-uppercase mb-1">
              Voucher Code
            </p>
            <h2 class="mb-0 text-secondary">ATLS1037</h2>
          </div>
          <div>
            <AntiButton variant="outline-primary">Show QR</AntiButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
