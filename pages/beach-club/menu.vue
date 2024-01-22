<script setup lang="ts">
import { menuListData } from "@/data/beach-club/menu"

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
