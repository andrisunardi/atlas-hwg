<script setup lang="ts">
type Props = {
  class?: string
}
const props = defineProps<Props>()
</script>
<template>
  <div :class="['tab-content', props.class]">
    <slot></slot>
  </div>
</template>
