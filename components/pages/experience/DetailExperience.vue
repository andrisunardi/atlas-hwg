<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const router = useRouter()

const store = useSection()
const { selectedSection } = store
</script>
<template>
  <section class="sc-news-detail-main py-main" ref="target">
    <div class="container">
      <AntiBreadcrumb class="pt-5 pb-3" :path="router.path" />
    </div>

    <div class="container h-100">
      <div class="row row-5">
        <div class="col-md-5 col-left">
          <AntiRatioImage
            v-if="selectedSection.image_url"
            :src="selectedSection.image_url"
            alt="Image"
            ratio="r-1-1 r-md-4-5"
            class="img-fluid mb-4 mb-md-0"
          />
        </div>
        <div class="col-md-7 col-right">
          <h2 v-if="selectedSection.name" class="events-title mb-0">
            {{ selectedSection.name }}
          </h2>
          <div class="row row-0 header-content">
            <div v-if="selectedSection.price" class="col-6">
              <span>Start From</span>
              <p class="mb-0">IDR{{ formatPrice(selectedSection.price) }}</p>
            </div>
            <div v-if="selectedSection.maximum_capacity" class="col-6">
              <span>Capacity</span>
              <p class="mb-0">{{ selectedSection.maximum_capacity }} Persons</p>
            </div>
          </div>
          <div class="body-wrapper">
            <p v-if="selectedSection.description">
              {{ selectedSection.description }}
            </p>
            <h6
              v-if="selectedSection.benefits"
              class="text-uppercase text-muted"
            >
              Inclusions
            </h6>
            <ul v-if="selectedSection.benefits" class="list-benefit">
              <li
                v-for="(item, i) in selectedSection.benefits"
                class="benefit-item"
                :key="i"
              >
                {{ item }}
              </li>
            </ul>
            <slot />
            <AntiButton variant="primary" class="btn-block mb-3">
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
