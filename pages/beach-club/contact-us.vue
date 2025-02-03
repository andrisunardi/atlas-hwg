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

const route = useRoute()

const _page = usePage()
const _contact = useContact()
const _home = useHome()

const isSuperClub = computed(() => route.path.includes("super-club"))

const outlet_id = isSuperClub.value
  ? NIGHT_CLUB_OUTLET_ID
  : BEACH_CLUB_OUTLET_ID

await _home.getOutlet(outlet_id)

const instagramPosts: any = await _contact.getInstagramPost(isSuperClub.value)
const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "contact-us")

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>
<template>
  <div>
    <h1 class="d-none">CONTACT US - ATLAS BEACH CLUB BALI</h1>
    <PagesContactusHeader
      v-if="pagedata"
      :data="contactUsHeaderData(pagedata)"
    />
    <PagesContactusLocation :data="contactUsLocationData()" />
    <PagesContactusInstagram
      v-if="instagramPosts"
      :data="
        contactUsInstagramData({
          galleryData: instagramPosts,
          instagramUsername: _home?.outlet?.instagram,
        })
      "
    />
    <!-- <PagesContactusInstagram :data="contactUsInstagramData()" /> -->
    <PagesContactusSocials
      :data="
        contactUsListData({
          facebookUsername: _home?.outlet?.facebook,
          waNumber: _home?.outlet?.contact,
        })
      "
    />
    <!-- <PagesContactusSocials :data="contactUsListData()" /> -->
  </div>
</template>

<style></style>
