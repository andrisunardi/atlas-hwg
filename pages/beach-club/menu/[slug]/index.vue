<script setup lang="ts">
// ** Hooks
import { useRouteHook } from "~/hooks/useRouteHook"
import type { AtlasMenuData } from "~/models/FoodMenu"

definePageMeta({
  layout: "default-alt",
})

useSeoMeta({
  title: "Beach Club | Menu | Atlas Beach Fest",
  description: "Menu Beach Club",
})

const route = useRoute()
const slug: any = route?.params?.slug

const { outlet_id } = useRouteHook()
const { getOutletMenuDetail } = useMenuList()

const atlasMenuData: AtlasMenuData | undefined = await getOutletMenuDetail({
  outlet_id,
  foodCategory: slug,
  is_visible_web: 1,
})

onMounted(() => {
  // Remove overflow-x: hidden from body and html
  document.body.style.overflowX = "unset !important"
  document.documentElement.style.overflowX = "unset !important"
})

onBeforeUnmount(() => {
  // Reapply overflow-x: hidden to body and html
  document.body.style.overflowX = "hidden"
  document.documentElement.style.overflowX = "hidden"
})
</script>
<template>
  <PagesMenuFoodMenuLanding
    v-if="atlasMenuData"
    :atlas-menus-data="atlasMenuData"
  />
</template>
