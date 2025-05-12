<script setup lang="ts">
// ** Vues
import { ref, onMounted } from "vue"

// ** Hooks
import type { MenuButtonData } from "~/models/FoodMenu"

defineOptions({
  inheritAttrs: false,
})

const { menuButtonsData } = defineProps({
  menuButtonsData: {
    type: Array as PropType<MenuButtonData[]>,
    default: [],
    required: false,
  },
})

const scrollContainer = ref<HTMLElement | null>(null)

const route = useRoute()
const menuListStore = useMenuList()

watchEffect(() => {
  const container = scrollContainer.value
  if (container) {
    const buttonsArray = Array.from(container.children)

    const foundButton = buttonsArray.find((button) => {
      return button.getAttribute("data-section") === menuListStore.sectionActive
    })

    if (!foundButton) {
      console.error("No button found with id:", menuListStore.sectionActive)
      return
    }

    ;(foundButton as HTMLElement).scrollIntoView({
      block: "nearest",
      behavior: "instant",
      inline: "center",
    })
  }
})

watch(
  () => route,
  (val) => {
    menuListStore.setSectionActive(val.params.slug as string)
  },
  { deep: true, immediate: true }
)

onMounted(() => {
  scrollContainer.value = document?.querySelector(".scroll-container")
})
</script>

<template>
  <div class="sc-button-menu">
    <div class="scroll-container">
      <!-- :bg-color-inline="`${
            menuListStore.sectionActive === btn.href
              ? btn.activeBgColorInline
              : btn.bgColorInline
          }`"
          :color-inline="btn.colorInline" -->
      <AntiButton
        v-for="(btn, btnIndex) in menuButtonsData"
        variant="primary"
        class-name="menu-btn"
        :link="`${menuListStore.sectionActive === btn.slug ? '' : btn.slug}`"
        :disabled="menuListStore.sectionActive === btn.slug"
        :data-section="btn.slug"
        :is-active="menuListStore.sectionActive === btn.slug"
        :key="btnIndex"
      >
        {{ btn.text }}
      </AntiButton>
    </div>
  </div>
</template>
<style scoped></style>
