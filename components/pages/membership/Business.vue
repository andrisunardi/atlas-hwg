<script setup lang="ts"></script>

<template>
  <div>
    <section class="sc-membership-business pt-3 pb-main">
      <div class="container">
        <div class="business-wrapper">
          <NuxtImg
            loading="lazy"
            src="/img/membership/img_membership-business.jpg"
            class="img-fluid business-img"
            alt="business"
          />
          <div class="row">
            <div class="col-md-6 position-relative">
              <div class="bg-blur" />
              <div class="position-relative">
                <h2 class="business-title">
                  FOR OUR <br />
                  BUSINESS PARTNER
                </h2>
                <p class="business-desc mb-4">
                  Unlocks Exclusive Perks for Your Business with Our Business
                  Partner Memberships
                </p>
                <AntiButton
                  variant="primary"
                  class="px-5"
                  link="/account/membership"
                  @click="
                    () => {
                      dataLayer({
                        event: 'click_package_membership',
                        content_title: 'Business Partner', // Poseidon Package
                        content_variant: 'Subscribe', // Benefits
                        content_section: 'Landing Page',
                      })
                    }
                  "
                >
                  Subscribe
                </AntiButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
