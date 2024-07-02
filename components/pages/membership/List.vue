<script setup>
const listPackage = [
  {
    img: "/img/membership/img_membership-poseidon.jpg",
    title: "Atlantis <br /> Package",
    startPrice: "IDR400.000",
    benefits: [
      "5% Off FnB",
      "30% OFF DAYBED ANYTIME",
      "10% OFF ON RETAIL",
      "AMENITIES BAG",
    ],
  },
  {
    img: "/img/membership/img_membership-atlantis.jpg",
    title: "Atlantis <br /> Package",
    startPrice: "IDR1.100.000",
    benefits: [
      "10% Off FnB",
      "30% OFF DAYBED ANYTIME",
      "GYM",
      "SURF SCHOOL LESSONS",
    ],
  },
]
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
      <div class="container px-sm-down-0">
        <div class="row">
          <div v-for="(item, i) in listPackage" class="col-md-6" :key="i">
            <div class="membership-package">
              <img :src="item.img" class="img-fluid" alt="banner" />
              <div class="package-body">
                <h2
                  class="title-package text-uppercase text-white"
                  v-html="item.title"
                />
                <h6 class="text-primary text-uppercase mb-0">Start From</h6>
                <p class>{{ item.startPrice }}</p>
                <ul class="list-benefit">
                  <li v-for="(item2, j) in item.benefits">
                    {{ item2 }}
                  </li>
                </ul>
                <div class="row">
                  <div class="col-md-6">
                    <AntiButton
                      variant="primary"
                      class="btn-block mb-2"
                      link="/account/membership"
                    >
                      Subscribe
                    </AntiButton>
                  </div>
                  <div class="col-md-6">
                    <AntiButton
                      variant="outline-primary"
                      class="btn-block"
                      link="/beach-club/membership/benefits"
                    >
                      Benefits
                    </AntiButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
