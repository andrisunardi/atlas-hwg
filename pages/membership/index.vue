<script setup lang="ts">
import { membershipContactData } from "@/data/beach-club/membership"

const _page = usePage()
const _membership = useMembership()
const pagedata: any = await _page.getPage(undefined, "membership")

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
    <!-- <PagesMembershipBusiness /> -->
    <PagesPrivateEventsContact :data="membershipContactData()" />
  </div>
</template>
