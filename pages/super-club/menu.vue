<script setup lang="ts">
import { menuListData } from "@/data/super-club/menu"

definePageMeta({
  layout: "dark-alt",
})

const _menu = useMenu()
const _page = usePage()
const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "menu")
  pagedata.value = getPage

  _menu.getMenu(NIGHT_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesMenuHeader />
    <PagesMenuList v-if="pagedata" :data="menuListData(pagedata, _menu)" />
  </div>
</template>

<style></style>
