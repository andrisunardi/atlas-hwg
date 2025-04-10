<script setup lang="ts">
import { useIntersectionObserver } from "@vueuse/core"
import type { TicketContent } from "~/models/Ticket"
import { dataLayer } from "~/utils/Utils"

const { ticketContentData } = defineProps<{
  ticketContentData?: TicketContent
}>()

const target = ref(null)
const hideStickyButton = ref(false)

const route = useRoute()
const pathname = route.path.replace(/\/$/, "")

const handleDatalayer = (title: any, price: any) => {
  dataLayer({
    event: "click_ticket_book_now",
    content_title: title,
    content_price: price,
  })
}

const { stop } = useIntersectionObserver(
  target,
  ([{ isIntersecting }], observerElement) => {
    hideStickyButton.value = isIntersecting
  },
  { threshold: 0.1 }
)
</script>

<template>
  <section class="sc-whatson-detail sc-ticket">
    <div class="container">
      <div class="modal-body-wrapper">
        <div class="row row-5">
          <div class="col-md-12 col-lg-5 col-left">
            <AntiRatioImage
              :src="ticketContentData?.content?.img as string"
              alt="promo"
              ratio=""
              class="img-fluid img-modal mb-4"
            />
          </div>
          <div class="col-md-12 col-lg-7 col-right col-right-wrapper">
            <h1 class="h2 events-title ticket-title mb-2">
              {{ ticketContentData?.content?.title }}
            </h1>
            <div class="body-wrapper">
              <div class="ticket-description">
                <p>
                  {{ ticketContentData?.content?.description }}
                </p>
              </div>
              <div v-if="ticketContentData?.content?.tnc">
                <h6 class="text-muted text-uppercase">Terms & Conditions</h6>
                <ul class="list-benefit">
                  <li
                    v-for="(item, i) in ticketContentData?.content?.tnc"
                    class="benefit-item"
                    :key="i"
                  >
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div v-if="ticketContentData?.content?.inclusions">
                <h6 class="text-muted text-uppercase">INCLUSIONS:</h6>
                <ul class="list-benefit">
                  <li
                    v-for="(item, i) in ticketContentData?.content?.inclusions"
                    class="benefit-item"
                    :key="i"
                  >
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div class="row">
                <div class="col-md-12">
                  <AntiButton
                    v-for="data in ticketContentData?.menus"
                    :key="data?.id"
                    variant="primary"
                    class="btn-block mb-3"
                    :link="`${pathname}/${data?.slug}`"
                    @click="() => handleDatalayer(data?.title, data?.price)"
                  >
                    {{ data?.title }}
                  </AntiButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="container btn-sticky"
      :class="hideStickyButton ? 'hidden' : 'hidden'"
    >
      <div class="row">
        <div class="col-12">
          <AntiButton
            v-for="data in ticketContentData?.menus"
            :key="data?.id"
            variant="primary"
            class="btn-block"
            :link="`${pathname}/${data?.slug}`"
            @click="() => handleDatalayer(data?.title, data?.price)"
          >
            {{ data?.title }}
          </AntiButton>
        </div>
      </div>
    </div>
  </section>
</template>
