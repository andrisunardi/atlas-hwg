<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { useWindowSize } from "@vueuse/core"

type DataTabsProps = {
  name: string
  target: string
}

type DataProps = {
  id: string
  list: Array<any>
}

type Props = {
  sectionName: string
  variant: "thumbnail" | "full-width"
  tabsVariant: "" | "underline" | "capsule"
  title: string
  text: string
  dataTabs: DataTabsProps[]
  data: DataProps[]
  imgRatio?: string
  cardVariant?: string
  firstCardLarge?: Boolean
  onClick: any
  viewDataLayer: any
}

const props = withDefaults(defineProps<Props>(), {
  title: "Title",
  text: "Description for this section",
  imgRatio: "r-9-16",
})

const { width } = useWindowSize()
const [trigger, anim] = useScrollAnim("fadeInUp", 0.05)
const activeTab = ref(props.dataTabs[0].target)
const isFullWidth = ref(false)

onMounted(() => {
  if (props.variant === "full-width") {
    isFullWidth.value = true
  }
})

const setActiveTab = (newActiveTab: string) => {
  activeTab.value = newActiveTab
}
</script>

<template>
  <div
    :id="`four-column-${variant}-${sectionName}`"
    :class="`sc-four-column ${variant}`"
    ref="trigger"
  >
    <!-- <div class=""> -->
    <div :class="!isFullWidth ? 'container' : ''">
      <h1 class="title" :class="anim(1)">{{ title }}</h1>
      <p class="description" :class="anim(2)">{{ text }}</p>
      <AntiTabsNav
        :data="dataTabs"
        :activeTab="activeTab"
        :setActiveTab="setActiveTab"
        :variant="tabsVariant"
        wrapperClassName="four-column-tabs-wrapper"
        :class="`four-column-tabs ${anim(3)}`"
        :idPrefix="sectionName"
      />
      <AntiTabsContent class="four-column-tabs-content">
        <AntiTabsPane
          v-for="(item, index) in data"
          :key="item.id"
          :id="item.id"
          :activeTab="activeTab"
          class="four-column-tabs-content__item"
        >
          <div
            :class="`row ${
              isFullWidth ? 'row-0' : ''
            } four-column-tabs-content__list`"
          >
            <div
              v-for="(itemList, i) in item.list"
              :key="`four-column-tabs-content__list-item-${i}`"
              :class="`${
                firstCardLarge && i === 0 ? 'col-md-6' : 'col-12 col-md-3'
              } four-column-tabs-content__list-item mb-3 ${anim(4 + i)}`"
            >
              <UtilsTrackVisibility :callback="() => viewDataLayer()">
                <AntiCard
                  v-bind="itemList"
                  :id="`${sectionName}__four-column-tabs-content__list-item-${i}`"
                  :title="itemList.title"
                  :text="itemList.text"
                  :variant="cardVariant || isFullWidth ? 'overlay' : 'boxless'"
                  :imgRatio="
                    firstCardLarge && i === 0
                      ? `${imgRatio} r-md-126-61`
                      : imgRatio
                  "
                  :onClick="props.onClick"
                />
              </UtilsTrackVisibility>
            </div>
          </div>
        </AntiTabsPane>
      </AntiTabsContent>
    </div>
    <!-- </div> -->
  </div>
</template>

<style scoped>
/* Add your component-specific styles here */
</style>
