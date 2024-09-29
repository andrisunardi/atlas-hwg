<script setup lang="ts">
import { useIntersectionObserver } from "@vueuse/core"
import { dataLayer, outletLink } from "~/utils/Utils"

const { data } = defineProps<{ data?: any }>()

const target = ref(null)
const hideStickyButton = ref(false)

const route = useRoute()

const handleDatalayer = (layer: any) => {
  dataLayer({
    event: "click_offer_book_now",
    content_title: layer.title,
  })
}

const { stop } = useIntersectionObserver(
  target,
  ([{ isIntersecting }], observerElement) => {
    console.log("isIntersecting", isIntersecting)
    hideStickyButton.value = isIntersecting
  },
  { threshold: 0.1 }
)
</script>

<template>
  <section class="sc-whatson-detail sc-offers-detail">
    <div class="container">
      <div class="modal-body-wrapper">
        <div class="row row-5">
          <div class="col-md-5 col-left">
            <AntiRatioImage
              :src="data?.img"
              alt="promo"
              ratio="r-316-499"
              class="img-fluid img-modal mb-4"
            />
          </div>
          <div class="col-md-7 col-right">
            <h2 class="events-title mb-2">
              {{ data?.title }}
            </h2>
            <div v-if="data?.date" class="date-wrapper">
              <h4 class="date">VALID UNTIL {{ data?.date }}</h4>
            </div>
            <div class="body-wrapper">
              <div
                v-if="data?.content?.description"
                v-html="data?.content?.description"
                class="mb-4"
              />
              <div v-if="data?.content?.tnc">
                <h6 class="text-muted text-uppercase">Terms & Conditions</h6>
                <ul class="list-benefit">
                  <li
                    v-for="(item, i) in data?.content?.tnc"
                    class="benefit-item"
                    :key="i"
                  >
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div class="row">
                <div class="col-md-10">
                  <AntiButton
                    ref="target"
                    variant="primary"
                    class="btn-block mb-5"
                    :link="
                      data?.button?.link ||
                      `/${outletLink(route.path)}/contact-us`
                    "
                    @click="() => handleDatalayer(data?.title, data?.price)"
                  >
                    {{ data?.button?.label || "Book Now" }}
                  </AntiButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="container btn-sticky" :class="hideStickyButton ? 'hidden' : ''">
      <div class="row">
        <div class="col-10">
          <AntiButton
            variant="primary"
            class="btn-block"
            :link="
              data?.button?.link || `/${outletLink(route.path)}/contact-us`
            "
            @click="() => handleDatalayer(data?.title, data?.price)"
          >
            {{ data?.button?.label || "Book Now" }}
          </AntiButton>
        </div>
      </div>
    </div>
  </section>
</template>
