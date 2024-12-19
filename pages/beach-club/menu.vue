<script setup lang="ts">
import { menuListData } from "@/data/beach-club/menu"

definePageMeta({
  layout: "default-alt",
})

const _menu = useMenu()
const _page = usePage()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "menu")
const menudata = await _menu.getMenu(BEACH_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <h1 class="d-none">MENU AT ATLAS BEACH CLUB BALI</h1>
    <PagesMenuHeader />
    <PagesMenuList v-if="pagedata" :data="menuListData(pagedata, menudata)" />
  </div>
</template>

<style></style>
