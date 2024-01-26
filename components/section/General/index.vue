<script setup lang="ts">
import CardList from "../CardList.vue"
import FourColumn from "./FourColumn.vue"
import GridImageColumn from "./GridImageColumn.vue"

type Props = {
  type:
    | "two-column-grid"
    | "two-column-list"
    | "two-column-text-right"
    | "two-column-text-left"
    | "three-column-grid-image"
    | "three-column-grid-card"
    | "four-column-default"
    | "four-column-thumbnail"
    | "four-column-full-width"
    | "left-alignment-grid"
    | "left-alignment-list"
    | "left-alignment-text-only"
  args?: any
  onClick?: any
  viewDataLayer?: any
}
const props = defineProps<Props>()
</script>
<template>
  <div class="sc-general">
    <div v-if="props.type === 'two-column-grid'">
      <GridImageColumn type="two-column" v-bind="props.args" />
    </div>
    <div v-if="props.type === 'three-column-grid-image'">
      <GridImageColumn type="three-column" v-bind="props.args" />
    </div>
    <div v-if="props.type === 'four-column-default'">
      <GridImageColumn
        type="four-column"
        v-bind="props.args"
        :onClick="props.onClick"
        :viewDataLayer="props.viewDataLayer"
      />
    </div>
    <div v-if="props.type === 'four-column-thumbnail'">
      <FourColumn
        variant="thumbnail"
        v-bind="props.args"
        :onClick="props.onClick"
        :viewDataLayer="props.viewDataLayer"
      />
    </div>
    <div v-if="props.type === 'four-column-full-width'">
      <FourColumn variant="full-width" v-bind="props.args" />
    </div>
    <div v-if="props.type === 'left-alignment-grid'">
      <CardList v-bind="props" type="type-2" />
    </div>
  </div>
</template>

<style scoped>
/* Add your styles here */
</style>
