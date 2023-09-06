<script setup lang="ts">
type Props = {
  theme: "light" | "dark"
  variant: "bar" | "number-slash" | "number-line"
  length: number
  activePage: number
  setActivePage: (page: number) => void
  onClick?: (index: number) => void
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  theme: "light",
  variant: "bar",
})

const handleClick = (index: number) => {
  if (props.onClick) {
    props.onClick(index)
  }
  if (props.setActivePage) {
    props.setActivePage(index)
  }
}
</script>
<template>
  <div>
    <template v-if="variant === 'bar'">
      <div :class="`page-indicator-bar page-indicator-${theme} ${className}`">
        <div
          v-for="(item, i) in Array(length)"
          :key="`page-indicator__item-${i}`"
          @click="handleClick(i)"
          class="page-indicator__item"
          :class="{ active: i === activePage }"
          role="button"
          aria-label="button"
          :tabindex="i"
        />
      </div>
    </template>
    <template v-else-if="variant.includes('number')">
      <div :class="`page-indicator-${variant} page-indicator-${theme}`">
        <span class="current-page">{{
          (activePage + 1).toString().padStart(2, "0")
        }}</span>
        <span v-if="variant === 'number-slash'"> / </span>
        <span class="end-page">{{ length.toString().padStart(2, "0") }}</span>
      </div>
    </template>
  </div>
</template>
