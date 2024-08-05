<script setup lang="ts">
const _page = usePage()
const _membership = useMembership()
const pagedata: any = await _page.getPage(undefined, "membership")

console.log("pagedata", pagedata)
// // ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// // ======================== SEO ===========================

const membershipData = await _membership.getMembershipList()
</script>

<template>
  <div>
    <PagesMembershipBanner v-if="pagedata" :data="pagedata" />
    <PagesMembershipList
      v-if="membershipData"
      :pagedata="pagedata"
      :data="membershipData"
    />
  </div>
</template>
