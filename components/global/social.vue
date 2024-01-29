<script lang="ts" setup>
import { dataLayer } from "@/utils/Utils"

import { beachClubSocial, superClubSocial } from "@/data/navbar-list"

const router = useRouter()

function listSocial() {
  if (router.currentRoute.value.path.includes("super-club")) {
    return superClubSocial
  } else if (router.currentRoute.value.path.includes("beach-club")) {
    return beachClubSocial
  }
}

const handledDataLayer = (data: any) => {
  dataLayer({
    event: "click_social",
    platform_name: data.dataLayer.platform_name,
  })
}
</script>

<template>
  <ul class="hwg-social">
    <li v-for="(item, i) in listSocial()" :key="i" class="social-item">
      <NuxtLink @click="handledDataLayer(item)" :to="item.link" target="_blank">
        <i :class="`aib ai-${item.name}`" />
      </NuxtLink>
    </li>
  </ul>
</template>
