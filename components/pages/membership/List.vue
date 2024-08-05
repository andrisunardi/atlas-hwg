<script setup>
const { data } = defineProps(["data"])
</script>

<template>
  <div>
    <section class="sc-membership-list py-main">
      <div class="container">
        <h2 class="list-title mb-5">
          Pick the best offer from Atlas Beach Fest for your perfect party &
          holiday membership for everyone. Enjoy the Biggest Beach CLUB in the
          world
        </h2>
      </div>
      <div class="container">
        <div class="row row-1">
          <div v-for="(item, i) in data" class="col-6" :key="item.id">
            <UtilsTrackVisibility
              :callback="
                () =>
                  dataLayer({
                    event: 'view_packages_membership',
                    content_title: item.name,
                    content_section: 'Landing Page',
                  })
              "
            >
              <div class="membership-package">
                <NuxtImg
                  :src="item.banner_url"
                  class="img-fluid"
                  alt="banner"
                />
                <div class="package-body">
                  <h2 class="title-package text-uppercase text-white">
                    {{ item.name }}
                  </h2>
                  <h6 class="text-primary text-uppercase mb-0">Start From</h6>
                  <p class>IDR{{ formatPrice(item.price) }}</p>
                  <ul class="list-benefit">
                    <li v-for="(item2, j) in item.benefits" :key="j">
                      {{ item2.name }}
                    </li>
                  </ul>
                  <div class="row">
                    <div class="col-md-6">
                      <AntiButton
                        variant="primary"
                        class="btn-block mb-2"
                        link="/account/membership"
                        @click="
                          () => {
                            dataLayer({
                              event: 'click_package_membership',
                              content_title: item.name, // Poseidon Package
                              content_variant: 'Subscribe', // Benefits
                              content_section: 'Landing Page',
                            })
                          }
                        "
                      >
                        Subscribe
                      </AntiButton>
                    </div>
                    <div class="col-md-6">
                      <AntiButton
                        variant="outline-primary"
                        class="btn-block"
                        link="/beach-club/membership/benefits"
                        @click="
                          () => {
                            dataLayer({
                              event: 'click_package_membership',
                              content_title: item.name, // Poseidon Package
                              content_variant: 'Benefits', // Benefits
                              content_section: 'Landing Page',
                            })
                          }
                        "
                      >
                        Benefits
                      </AntiButton>
                    </div>
                  </div>
                </div>
              </div>
            </UtilsTrackVisibility>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
