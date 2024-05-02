<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const route = useRoute()
const router = useRouter()

const store = useSection()
const reserve_store = useReservation()

const lastIndex = route?.path.lastIndexOf("-")
const result = route?.path.substring(0, lastIndex)
const { selectedSection } = store
const isSuperClub = router.currentRoute.value.path.includes("super-club")

const handleReserve = () => {
  console.log("selectedSection", selectedSection)

  if (selectedSection.button) window.open(selectedSection.button.link, "_blank")
  else {
    reserve_store.$reset()
    // emit("confirm")
    // reserve_store.clickSection(selectedSection)
    reserve_store.tablesCardFromLanding([selectedSection])
    dataLayer({
      event: "click_reserve_experience",
      content_title: selectedSection.name,
      content_price: selectedSection.price,
    })

    localStorage.setItem("item_reserve", "click_reserve_experience")
    localStorage.setItem("item_name", "Click Reserve Experience")

    router.push(
      `/${
        isSuperClub === true ? "super-club" : "beach-club"
      }/reservation?section=selected`
    )
  }
}
</script>
<template>
  <section class="sc-news-detail-main py-main" ref="target">
    <div class="container">
      <AntiBreadcrumb class="pt-5 pb-3" :path="result" />
    </div>

    <div class="container h-100">
      <div class="row row-5">
        <div class="col-md-5 col-left">
          <AntiRatioImage
            v-if="data.image_url"
            :src="data.image_url"
            alt="Image"
            ratio="r-1-1 r-md-4-5"
            class="img-fluid mb-4 mb-md-0"
          />
        </div>
        <div class="col-md-7 col-right">
          <h2 v-if="data.name" class="events-title mb-0">
            {{ data.name }}
          </h2>

          <div class="row row-0">
            <p class="wrapper-flag">Under Maintenance</p>
          </div>

          <div class="row row-0 header-content">
            <div v-if="data.price" class="col-6">
              <span>Start From</span>
              <p class="mb-0">IDR{{ formatPrice(data.price) }}</p>
            </div>
            <div v-if="data.maximum_capacity" class="col-6">
              <span>Perfect For</span>
              <p class="mb-0">{{ data.maximum_capacity }} Persons</p>
            </div>
          </div>
          <div class="body-wrapper">
            <p v-if="data.description">
              {{ data.description }}
            </p>

            <h6 v-if="data.benefits" class="text-uppercase text-muted">
              Inclusions
            </h6>
            <ul v-if="data.benefits" class="list-benefit">
              <li
                v-for="(item, i) in data.benefits"
                class="benefit-item"
                :key="i"
              >
                {{ item }}
              </li>
            </ul>
            <slot />
            <AntiButton
              variant="primary"
              class="btn-block mb-3"
              @click="handleReserve"
            >
              Reserve
            </AntiButton>
            <!-- <div class="navigation-wrapper mb-5">
                <AntiButton variant="link-secondary prev">Prev</AntiButton>
                <AntiButton variant="link-secondary next">Next</AntiButton>
              </div> -->
            <!-- <p class="text-center small text-muted">
                Booking process will be handled by our customer service through
                WhatsApp
              </p> -->
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
