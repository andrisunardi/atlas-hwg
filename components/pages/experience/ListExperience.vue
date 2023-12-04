<script setup lang="ts">
import ModalExperience from "@/components/global/modal-experience.vue"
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
      img: selectedData?.value?.img || "empty",
      title: selectedData?.value?.title || "empty",
      price: selectedData?.value?.price || "empty",
      description: selectedData?.value?.description || "empty",
      numberPeople: selectedData?.value?.numberPeople || "empty",
      inclusions: selectedData?.value?.inclusions || "empty",
      onConfirm() {
        close()
      },
    }
  }),
})

const clickCard = (data: any) => {
  const dataModal = {
    img: data.img || "empty",
    title: data.title || "empty",
    price: data.price || "empty",
    description: data.description || "empty",
    numberPeople: data.numberPeople || "empty",
    inclusions: data.inclusions || "empty",
  }
  selectedData.value = dataModal
  open()
}
</script>

<template>
  <section class="sc-hotels-partners-list py-main">
    <div class="container">
      <div class="row">
        <div v-for="(item, i) in data.list" class="col-md-4" :key="i">
          <AntiCard
            :className="['card-hotel mb-3']"
            variant="overlay"
            :img="item.img"
            imgRatio="r-3-4"
            :title="item.title"
            title-class-name="h1"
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
        </div>
      </div>
    </div>
  </section>
</template>
