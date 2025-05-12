<script setup lang="ts">
import { useWindowSize } from "~/hooks/useWindowSize"
import type { AtlasMenuData } from "~/models/FoodMenu"

// ** Hooks

// ** Models

defineOptions({
  inheritAttrs: false,
})

const { atlasMenusData } = defineProps({
  atlasMenusData: {
    type: Object as PropType<AtlasMenuData>,
    default: {},
    required: false,
  },
})

const { isXl } = useWindowSize()
</script>
<template>
  <div class="sc-foodmenu-landing">
    <div :class="{ container: isXl }">
      <div class="foodmenu-wrapper row">
        <!-- <div class="hidden-helper col-xxl-1" /> -->
        <div class="col-12 col-xxl-2 col-lg-3">
          <PagesMenuFoodMenuComponentsButtonMenu
            v-if="atlasMenusData?.menuButtons"
            :menu-buttons-data="atlasMenusData?.menuButtons"
          />
        </div>
        <div class="col-12 col-lg-8">
          <PagesMenuFoodMenuComponentsImageMenu
            v-if="atlasMenusData?.menus"
            :menus-data="atlasMenusData?.menus"
          />
        </div>
        <!-- <div class="hidden-helper col-xxl-1" /> -->
      </div>
    </div>
  </div>
</template>
