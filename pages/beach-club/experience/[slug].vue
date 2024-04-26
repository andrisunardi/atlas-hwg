<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const dataExp = {
  title: "VVIP & VIP Sofa",
  img: "/img/home/rsvp/beach-club/vvip_vip-sofa.jpg",
  numberPeople: "8 - 12 Persons",
  price: "IDR6.000.000",
  description:
    "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
  inclusions: ["Public pool access", "Wi-Fi connection", "Free towel 4pcs"],
  buttonText: "Reserve",
}
</script>
<template>
  <div>
    <!-- <AntiSeo
      :title="newsStore.selectedNews[0]?.seo?.title"
      :description="newsStore.selectedNews[0]?.seo?.description"
      :image="newsStore.selectedNews[0]?.seo?.image"
    /> -->
    <PagesExperienceDetailExperience :data="dataExp" />
  </div>
</template>
