<script setup lang="ts">
type Props = {
  id: string
  class?: string
  activeTab: string
}
const props = defineProps<Props>()
</script>
<template>
  <div
    :class="`tab-pane fade ${id === props.activeTab ? 'show active' : ''} ${
      props.class
    }`"
    :id="props.id"
    role="tabpanel"
    :aria-labelledby="props.id"
    data-tab-content
  >
    <slot></slot>
  </div>
</template>
