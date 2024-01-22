<script setup lang="ts">
import { menuListData } from "@/data/super-club/menu"

definePageMeta({
  layout: "default-alt",
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesMenuHeader />
    <PagesMenuList :data="menuListData()" />
  </div>
</template>

<style></style>
