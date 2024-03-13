<script setup lang="ts">
import { menuListData } from "@/data/super-club/menu"

definePageMeta({
  layout: "dark-alt",
})

const _menu = useMenu()

onMounted(() => {
  _menu.getMenu(NIGHT_CLUB_OUTLET_ID)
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
