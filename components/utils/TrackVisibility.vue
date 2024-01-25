import { log } from 'console';
<script setup>
import { ref } from "vue"
import { useIntersectionObserver } from "@vueuse/core"

const props = defineProps(["callback"])

const target = ref(null)
const targetIsVisible = ref(false)

const { stop } = useIntersectionObserver(
  target,
  ([{ isIntersecting }], observerElement) => {
    if (isIntersecting && !targetIsVisible.value) {
      targetIsVisible.value = true
    }
  },
  { threshold: 0.35 }
)

watch(
  () => targetIsVisible.value,
  (val) => {
    if (val) props.callback()
  }
)
</script>

<template>
  <div ref="target">
    <slot />
  </div>
</template>
