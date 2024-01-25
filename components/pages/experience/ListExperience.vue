<script setup lang="ts">
import ModalExperience from "@/components/global/modal-experience.vue"
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { dataLayer } from "@/utils/Utils"
import { useModal } from "vue-final-modal"
// import ModalExperience from "./components/HotelModal.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const selectedData = ref(null)

const { open, close } = useModal({
  component: ModalExperience,
  attrs: computed(() => {
    return {
      img: selectedData?.value?.img,
      title: selectedData?.value?.title,
      price: selectedData?.value?.price,
      description: selectedData?.value?.description,
      numberPeople: selectedData?.value?.numberPeople,
      inclusions: selectedData?.value?.inclusions,
      onConfirm() {
        close()
      },
    }
  }),
})

const clickCard = (data: any) => {
  const dataModal = {
    img: data.img,
    title: data.title,
    price: data.price,
    description: data.description,
    numberPeople: data.numberPeople,
    inclusions: data.inclusions,
  }
  selectedData.value = dataModal
  open()

  dataLayer({
    event: "click_hotel_partner",
    content_title: data.title,
    content_price: data.price,
  })
}

const [trigger, anim] = useScrollAnim()
</script>

<template>
  <section class="sc-hotels-partners-list pt-4 pb-main" ref="trigger">
    <div class="container">
      <div class="row">
        <div v-for="(item, i) in data.list" class="col-md-4" :key="i">
          <UtilsTrackVisibility
            :callback="
              () =>
                dataLayer({
                  event: 'view_hotel_partner',
                  content_title: item.title,
                  content_price: item.price,
                })
            "
          >
            <AntiCard
              :className="['card-hotel mb-3', anim(i + 3)]"
              variant="overlay"
              :img="item.img"
              imgRatio="r-3-4"
              :title="item.title"
              title-class-name="h1 text-uppercase"
              img-overlay="20"
            >
              <h5>{{ item.price }}</h5>
              <div class="row row-0 body-wrapper">
                <div class="col-6">
                  <span>Capacity</span>
                  <p class="mb-0">{{ item.numberPeople }}</p>
                </div>
                <div class="col-6">
                  <span>Start From</span>
                  <p class="mb-0">{{ item.price }}</p>
                </div>
              </div>
              <AntiButton
                variant="primary"
                className="btn-block"
                :onClick="() => clickCard(item)"
              >
                {{ item.buttonText }}
              </AntiButton>
            </AntiCard>
          </UtilsTrackVisibility>
        </div>
      </div>
    </div>
  </section>
</template>
