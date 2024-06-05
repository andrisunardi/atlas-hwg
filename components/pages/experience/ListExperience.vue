<script setup lang="ts">
import ModalExperience from "@/components/global/modal-experience.vue"
import { useModal } from "vue-final-modal"

import { dataLayer, formatPrice, outletLink } from "~/utils/Utils"

// import ModalExperience from "./components/HotelModal.vue"
const route = useRoute()

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const _controller = useExperience()

const { open, close } = useModal({
  component: ModalExperience,
  attrs: computed(() => {
    return {
      onConfirm() {
        close()
      },
    }
  }),
})

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")
const outlet_id = isSuperClub ? NIGHT_CLUB_OUTLET_ID : BEACH_CLUB_OUTLET_ID

const clickCard = (data: any) => {
  _controller.clickExperience(data)
  router.push(
    `/${outletLink(route.path)}${experienceLink(route.path, data.slug)}`
  )
  dataLayer({
    event: "click_experience",
    content_title: data.title,
    content_price: data.price,
  })
}
</script>

<template>
  <section class="sc-hotels-partners-list pt-4 pb-main">
    <div class="container">
      <div class="row">
        <div v-for="(item, i) in data.list" class="col-md-4" :key="i">
          <UtilsTrackVisibility
            :callback="
              () =>
                dataLayer({
                  event: 'view_experience',
                  content_title: item.title,
                  content_price: item.price,
                })
            "
          >
            <AntiCard
              :className="['card-hotel mb-3 fadeInUp', `d${i + 4}`]"
              variant="overlay"
              :img="item.image_url"
              imgRatio="r-3-4"
              :title="item.title || item.name"
              title-class-name="h1 text-uppercase"
            >
              <div class="row row-0 body-wrapper">
                <div class="col-6">
                  <span>Start From</span>
                  <p class="mb-0">IDR{{ formatPrice(item.price) }}</p>
                </div>
                <div class="col-6">
                  <span>Capacity</span>
                  <p class="mb-0">{{ item.maximum_capacity }} PERSONS</p>
                </div>
              </div>
              <AntiButton
                variant="primary"
                className="btn-block"
                :onClick="() => clickCard(item)"
              >
                Reserve
              </AntiButton>
            </AntiCard>
          </UtilsTrackVisibility>
        </div>
      </div>
    </div>
  </section>
</template>
