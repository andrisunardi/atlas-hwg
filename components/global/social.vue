<script lang="ts" setup>
import { dataLayer } from "@/utils/Utils"

import { beachClubSocial, superClubSocial } from "@/data/navbar-list"

const router = useRouter()
const props = defineProps(["iconClassName"])

function listSocial() {
  if (router.currentRoute.value.path.includes("super-club")) {
    return superClubSocial
  } else if (router.currentRoute.value.path.includes("beach-club")) {
    return beachClubSocial
  } else return beachClubSocial
}

const handledDataLayer = (data: any) => {
  dataLayer(data.datalayer)
}
</script>

<template>
  <ul class="hwg-social">
    <li v-for="(item, i) in listSocial()" :key="i" class="social-item">
      <NuxtLink @click="handledDataLayer(item)" :to="item.link" target="_blank">
        <i :class="`aib ai-${item.name} ${props.iconClassName}`" />
      </NuxtLink>
    </li>
  </ul>
</template>
