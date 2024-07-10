<script setup lang="ts">
const _page = usePage()
// const pagedata: any = await _page.getPage(BEACH_CLUB_OUTLET_ID, "membership")

// console.log("pagedata", pagedata)
// // ======================== SEO ===========================
// useSeoMeta({
//   title: pagedata?.meta_title,
//   description: pagedata?.meta_description,
// })
// // ======================== SEO ===========================

const membershipData = await _page.getMembershipList()
</script>

<template>
  <div>
    <PagesMembershipBanner />
    <PagesMembershipList v-if="membershipData" :data="membershipData" />
  </div>
</template>
