<script setup lang="ts">
import {
  contactUsHeaderData,
  contactUsLocationData,
  contactUsInstagramData,
  contactUsListData,
} from "@/data/beach-club/contact-us"

definePageMeta({
  layout: "default-alt",
})

const _contact = useContact()

onMounted(async () => {
  await _contact.getSubject(BEACH_CLUB_OUTLET_ID)
})

const listSubject = computed(() => [
  ..._contact.subjectList.map((item: any) => ({
    label: item.name,
    code: item.id,
  })),
])
</script>
<template>
  <div>
    <AntiSeo title="Contact Us | Atlas Beach Fest" />
    <PagesContactusHeader
      :data="contactUsHeaderData(listSubject)"
      :outlet_id="BEACH_CLUB_OUTLET_ID"
    />
    <PagesContactusLocation :data="contactUsLocationData()" />
    <PagesContactusInstagram :data="contactUsInstagramData()" />
    <PagesContactusSocials :data="contactUsListData()" />
  </div>
</template>

<style></style>
