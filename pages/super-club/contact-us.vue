<script setup lang="ts">
import {
  contactUsHeaderData,
  contactUsLocationData,
  contactUsInstagramData,
  contactUsListData,
} from "@/data/super-club/contact-us"

definePageMeta({
  layout: "dark-alt",
})

const _contact = useContact()

onMounted(async () => {
  await _contact.getSubject(NIGHT_CLUB_OUTLET_ID)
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
      :outlet_id="NIGHT_CLUB_OUTLET_ID"
    />
    <PagesContactusLocation :data="contactUsLocationData()" />
    <PagesContactusInstagram :data="contactUsInstagramData()" />
    <PagesContactusSocials :data="contactUsListData()" />
  </div>
</template>

<style></style>
