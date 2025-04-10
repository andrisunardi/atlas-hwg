<script setup lang="ts">
import { useIntersectionObserver } from "@vueuse/core"
import { useModal } from "vue-final-modal"
import { dataLayer } from "~/utils/Utils"
import ModalMenuTicket from "../../global/modal-menu-ticket.vue"
import type { TicketContentData, TicketContentDetail } from "~/models/Ticket"

const { ticketDetailData } = defineProps<{
  ticketDetailData?: TicketContentDetail
}>()

const target = ref(null)
const hideStickyButton = ref(false)

const ticketStore = useTicket()

const route = useRoute()
const router = useRouter()

const pathname = route.path
const slug = route.params.slug

const segments = pathname.split("/")
const basePath = segments.slice(0, 3).join("/")

const handleDatalayer = (eventName: string, title: string, price: number) => {
  dataLayer({
    event: eventName,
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

const attrs = computed(() => ({
  data: ticketDetailData!,
  onConfirm() {
    closeSection()
  },
  onClose() {
    closeSection()
  },
}))

const { open: openMenuTicket, close: closeSection } = useModal({
  component: ModalMenuTicket,
  attrs: attrs.value, // unwrapping the computed value here
})

const handeAddProduct = (data: TicketContentDetail) => {
  if (data) {
    ticketStore.addProduct(data?.menu)
    handleDatalayer("add_to_cart_ticket", data?.menu?.title, data?.menu?.price)
    router.push(`/ticket/purchase/${data?.content?.slug}`)
  }
}
const handleSeeOurMenu = ({ data }: { data: TicketContentDetail }) => {
  handleDatalayer(
    "click_see_our_menu",
    ticketDetailData?.menu?.name ?? "",
    ticketDetailData?.menu?.price ?? 0
  )

  if (data?.content?.buttonLink) {
    window.open("https://menu.atlasbeachfest.com/", "_blank")
    return
  }
  if (data?.menus[0]) {
    openMenuTicket()
    return
  }
}
</script>

<template>
  <section class="sc-whatson-detail sc-ticket-detail">
    <div class="container">
      <div class="modal-body-wrapper">
        <div class="row row-5">
          <div class="col-md-12 col-lg-5 col-left">
            <AntiRatioImage
              :src="ticketDetailData?.content?.img as string"
              alt="promo"
              ratio=""
              class="img-fluid img-modal mb-4"
            />
          </div>
          <div class="col-md-12 col-lg-7 col-right col-right-wrapper">
            <h1 class="h2 events-title ticket-title mb-2">
              {{ ticketDetailData?.content?.title }}
            </h1>
            <div class="body-wrapper">
              <div
                v-if="ticketDetailData?.content?.description"
                v-html="ticketDetailData?.content?.description"
                class="mb-4"
              />
              <div v-if="ticketDetailData?.content?.tnc">
                <h6 class="text-muted text-uppercase">Terms & Conditions</h6>
                <ul class="list-benefit">
                  <li
                    v-for="(item, i) in ticketDetailData?.content?.tnc"
                    class="benefit-item"
                    :key="i"
                  >
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div v-if="ticketDetailData?.content?.inclusions">
                <h6 class="text-secondary text-uppercase">INCLUSIONS:</h6>
                <ul class="list-benefit">
                  <li
                    v-for="(item, i) in ticketDetailData?.content?.inclusions"
                    class="benefit-item"
                    :key="i"
                  >
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div class="row mb-4" ref="target">
                <div
                  class="col-6 col-md-6"
                  v-if="ticketDetailData?.content?.buttonName"
                >
                  <AntiButton
                    variant="primary"
                    class="btn-block"
                    @click="
                      () => {
                        handleSeeOurMenu({ data: ticketDetailData })
                      }
                    "
                  >
                    {{ ticketDetailData?.content?.buttonName }}
                  </AntiButton>
                </div>
                <div
                  :class="[
                    ticketDetailData?.content?.buttonName
                      ? 'col-6 col-md-6'
                      : 'col-12 col-md-12',
                  ]"
                >
                  <AntiButton
                    variant="primary"
                    class="btn-block"
                    @click="handeAddProduct(ticketDetailData!)"
                  >
                    BOOK NOW
                  </AntiButton>
                </div>
              </div>
              <div>
                <h2 class="h6 booking-title text-secondary">
                  SEE OTHER PACKAGES :
                </h2>
              </div>
              <div class="row">
                <div
                  v-for="data in ticketDetailData?.menus"
                  :key="data?.id"
                  class="col-md-12"
                >
                  <AntiButton
                    v-if="data?.slug !== slug"
                    ref="target"
                    variant="primary"
                    class="btn-block mb-3"
                    :link="`${basePath}/${data?.slug}`"
                    @click="
                      () =>
                        handleDatalayer(
                          'click_ticket_book_now',
                          data?.name,
                          data?.price
                        )
                    "
                  >
                    {{ data?.name }}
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
        <div class="col-10 col-lg-4 mb-2">
          <AntiButton
            variant="primary"
            class="btn-block"
            @click="
              () => {
                handleSeeOurMenu({ data: ticketDetailData! })
              }
            "
          >
            SEE OUR MENU
          </AntiButton>
        </div>
        <div class="col-10 col-lg-4">
          <AntiButton
            variant="primary"
            class="btn-block"
            @click="handeAddProduct(ticketDetailData!)"
          >
            BOOK NOW
          </AntiButton>
        </div>
      </div>
    </div>
  </section>
</template>
