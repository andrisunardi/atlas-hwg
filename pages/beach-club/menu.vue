<script setup lang="ts">
import { menuListData } from "@/data/beach-club/menu"

definePageMeta({
  layout: "default-alt",
})

useSeoMeta({
  title: "Menu | Atlas Beach Fest",
})

const _menu = useMenu()
const _page = usePage()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "menu")
const menudata = await _menu.getMenu(BEACH_CLUB_OUTLET_ID)
</script>

<template>
  <div>
    <PagesMenuHeader />
    <PagesMenuList v-if="pagedata" :data="menuListData(pagedata, menudata)" />
  </div>
</template>

<style></style>
