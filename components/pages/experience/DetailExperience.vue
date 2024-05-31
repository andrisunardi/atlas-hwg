<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
console.log("data data", data)

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")

const store = useSection()
const reserve_store = useReservation()

const route = useRoute()
const lastIndex = route?.path.lastIndexOf("-")
const result = route?.path.substring(0, lastIndex)

const handleReserve = (data: any) => {
  if (isSuperClub) {
    // meta
    dataLayer({
      event: "Click_Sofa_477594907087579",
      meta_event: "Click Sofa",
    })
    // tiktok
    dataLayer({
      event: "Click_Sofa_7246300868616716289",
      tiktok_trigger_event: "Click_Sofa",
    })
  } else {
    // meta
    dataLayer({
      event: "Click_Daybed_477594907087579",
      meta_event: "Click_Daybed",
    })
    // tiktok
    dataLayer({
      event: "Click_Daybed_7246300868616716289",
      tiktok_trigger_event: "Click_Daybed",
    })
  }

  reserve_store.$reset()
  reserve_store.tablesCardFromLanding([data])
  dataLayer({
    event: "click_reserve_experience",
    content_title: data.name,
    content_price: data.price,
  })

  localStorage.setItem("item_reserve", "click_reserve_experience")
  localStorage.setItem("item_name", "Click Reserve Experience")

  router.push(
    `/${
      isSuperClub === true ? "super-club" : "beach-club"
    }/reservation?section=selected`
  )
}

onMounted(() => {
  // meta
  dataLayer({
    event: "PageView_Daybed_477594907087579",
    meta_event: "PageView_Daybed",
  })
  // tiktok
  dataLayer({
    event: "PageView_Daybed_7246300868616716289",
    tiktok_trigger_event: "PageView_Daybed",
  })
})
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
            v-if="data?.image_url"
            :src="data?.image_url"
            alt="Image"
            ratio="r-1-1 r-md-4-5"
            class="img-fluid mb-4 mb-md-0"
          />
        </div>
        <div class="col-md-7 col-right">
          <h2 v-if="data.name" class="events-title mb-0">
            {{ data.name }}
          </h2>

          <!-- <div class="row row-0">
            <p class="wrapper-flag">Under Maintenance</p>
          </div> -->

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
            <AntiButton
              variant="primary"
              class="btn-block mb-3"
              @click="() => handleReserve(data)"
            >
              Reserve
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
