<script setup lang="ts">
const listEvents = [
  {
    title: "Birthdays",
    text: "Another year of awesomeness calls for a celebration!",
    price: "IDR10.000.000",
  },
  {
    title: "PRIVATE PARTY",
    text: "Another year of awesomeness calls for a celebration!",
    price: "IDR10.000.000",
  },
  {
    title: "CORPORATE EVENTS",
    text: "Another year of awesomeness calls for a celebration!",
    price: "IDR10.000.000",
  },
]
</script>

<template>
  <section class="sc-privateevents-events pt-main">
    <div class="container">
      <div class="row">
        <div class="col-md-5">
          <h2 class="h1 events-title">
            MOMENTS <br class="d-md-none" />
            YOU’LL NEVER <br class="d-md-none" />
            FORGET
          </h2>
          <p>
            Celebrate your special moment at Bali’s most undeniably stylish and
            deeply rooted in local culture. Atlas Beach Fest is unlike anything
            else on the island.
          </p>
          <div class="button-wrapper">
            <AntiButton variant="primary"> Contact Us </AntiButton>
            <AntiButton variant="link"> Download Brochure </AntiButton>
          </div>
        </div>
      </div>
    </div>
    <div class="events-list">
      <div class="container list-container">
        <div class="row row-0">
          <div
            v-for="(item, i) in listEvents"
            class="col-12 col-md-4 list-item"
            :key="i"
          >
            <div class="container">
              <h2 class="text-uppercase mb-0">{{ item.title }}</h2>
              <p>{{ item.text }}</p>
              <label class="pricing-label">Pricing starts from</label>
              <p class="mb-0">{{ item.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
