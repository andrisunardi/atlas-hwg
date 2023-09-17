<template>
  <div class="splitting-wrapper">
    <div ref="splittingRef" class="splitting-reference">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import "splitting/dist/splitting.css"
import "splitting/dist/splitting-cells.css"
import { onMounted, ref } from "vue"

export default {
  name: "SplittingText",
  setup() {
    const splittingRef = ref(null)

    onMounted(() => {
      import("splitting").then((module) => {
        module.default({ target: splittingRef.value, by: "lines" })
      })
    })

    return {
      splittingRef,
    }
  },
}
</script>
