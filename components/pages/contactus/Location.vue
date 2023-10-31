<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="sc-contactus-location">
    <div class="container px-md-down-0">
      <div class="row row-0">
        <div class="col-md-6">
          <div class="location-body">
            <h2 class="h1 location-title mr-lg-6">
              {{ data.title }}
            </h2>
            <h6>{{ data.place }}</h6>
            <p class="location-address">
              {{ data.address }}
            </p>
            <AntiImage
              src="/img/contact-us/img_contact-gfx.png"
              className="img-fluid location-gfx"
              alt="gfx"
            />
          </div>
        </div>
        <iframe
          class="location-map"
          allowFullScreen
          width="100%"
          height="100%"
          :src="data.geoLoctaion"
        />
      </div>
    </div>
  </section>
</template>
