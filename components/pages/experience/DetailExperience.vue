<script setup lang="ts">
const { data, breadcrumb } = defineProps({
  data: {
    type: Object,
    required: true,
  },
  breadcrumb: {
    type: String,
    required: true,
  },
})

const router = useRouter()
const route = useRoute()
const isSuperClub = computed(() => route.path.includes("super-club"))

const reserve_store = useReservation()

console.log("isSuperClub", isSuperClub)

const handleReserve = (data: any) => {
  if (isSuperClub.value) {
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
  // reserve_store.tablesCardFromLanding([data])
  dataLayer({
    event: "click_reserve_experience",
    content_title: data.name,
    content_price: data.price,
  })

  localStorage.setItem("item_reserve", "click_reserve_experience")
  localStorage.setItem("item_name", "Click Reserve Experience")

  router.push(
    `/${isSuperClub.value ? "super-club" : "beach-club"}/reservation?section=${
      data?.table_section?.id
    }`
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
      <AntiBreadcrumb class="pt-0 pt-md-5 pb-3" :path="breadcrumb" />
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
          <h1 class="events-title mb-0">
            {{ data.title || data.name }}
          </h1>

          <!-- <div class="row row-0">
            <p class="wrapper-flag">Under Maintenance</p>
          </div> -->

          <div class="row row-0 header-content">
            <div v-if="data.price" class="col-6">
              <h2 class="label">Start From</h2>
              <p class="mb-0">IDR{{ formatPrice(data.price) }}</p>
            </div>
            <div v-if="data.maximum_capacity" class="col-6">
              <h2 class="label">Perfect For</h2>
              <p class="mb-0">{{ data.maximum_capacity }} Persons</p>
            </div>
          </div>
          <div class="body-wrapper">
            <p v-if="data.description" v-html="data.description" />

            <h2 v-if="data.benefits" class="h6 text-uppercase text-muted">
              Inclusions
            </h2>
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
