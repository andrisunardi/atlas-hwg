<script setup lang="ts">
import { menuListData } from "@/data/beach-club/menu"

definePageMeta({
  layout: "default-alt",
})

const _menu = useMenu()

onMounted(() => {
  _menu.getMenu(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesMenuHeader />
    <PagesMenuList :data="menuListData(_menu)" />
  </div>
</template>

<style></style>
