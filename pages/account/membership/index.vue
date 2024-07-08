<script setup>
import { useModal } from "vue-final-modal"
import ModalMembership from "@/components/global/modal-membership.vue"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const listPackage = [
  {
    bg: "/img/membership/bg_package-atlantis.jpg",
    title: "Atlantis <br /> Package",
    price: "IDR 400.000",
    benefits: ["5% OFF FNB", "5% OFF FNB", "5% OFF FNB", "5% OFF FNB"],
  },
  {
    bg: "/img/membership/bg_package-poseidon.jpg",
    title: "Poseidon <br /> Package",
    price: "IDR 1.100.000",
    benefits: ["15% OFF FNB", "15% OFF FNB", "15% OFF FNB", "15% OFF FNB"],
    className: "poseidon",
  },
]

const { open, close } = useModal({
  component: ModalMembership,
  attrs: computed(() => {
    return {
      onClose() {
        close()
      },
    }
  }),
})
</script>

<template>
  <div class="sc-account-membership">
    <h1 class="text-uppercase text-secondary">My Membership</h1>
    <div class="d-flex justify-content-between mb-4">
      <h4 class="text-uppercase mb-0">
        Elevate your experience by <br />
        atlas membership
      </h4>
      <div>
        <AntiButton variant="outline-primary" @click="open">
          Membership Benefits
        </AntiButton>
      </div>
    </div>
    <p class="text-gray-300">
      Embrace Exclusive Access with Our <br />
      Beach Club Membership!
    </p>
    <div class="row">
      <div v-for="(item, i) in listPackage" class="col-md-6" :key="i">
        <div class="package-membership" :class="item.className">
          <img
            :src="item.bg"
            class="img-fluid bg-membership"
            alt="background"
          />
          <div class="position-relative">
            <h2 v-html="item.title" class="title-package text-uppercase" />
            <p class="text-uppercase font-size-12px text-primary mb-0">
              Start From
            </p>
            <h5>{{ item.price }}</h5>
            <ul class="package-benefit mb-3">
              <li v-for="(item2, j) in item.benefits" :key="j">{{ item2 }}</li>
            </ul>
            <AntiButton
              variant="link"
              class-name="btn-block mb-3"
              @click="open"
            >
              See All Benefit
            </AntiButton>
            <AntiButton
              variant="outline-primary"
              class-name="btn-block"
              link="/account/membership/subscribe"
            >
              Become a Member
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
