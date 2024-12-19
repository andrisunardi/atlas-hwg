<script setup lang="ts">
import { menuListData } from "@/data/super-club/menu"

definePageMeta({
  layout: "default-alt",
})

const _menu = useMenu()
const _page = usePage()
const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "menu")
const menuData = await _menu.getMenu(NIGHT_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <h1 class="d-none">MENU AT ATLAS SUPER CLUB BALI</h1>
    <PagesMenuHeader />
    <PagesMenuList v-if="pagedata" :data="menuListData(pagedata, menuData)" />
  </div>
</template>

<style></style>
