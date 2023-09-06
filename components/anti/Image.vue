<script lang="ts" setup>
type Props = {
  id?: string
  src: string
  alt?: string
  className?: string
  format?: string
  quality?: number
  fit?: string
  fill?: boolean
  loading?: string
  width?: string
  height?: string
  onLoad?: () => void
}

const props = withDefaults(defineProps<Props>(), {
  alt: "Nuxt Image alt",
  className: "",
  format: "webp",
  quality: 100,
  loading: "lazy",
  fit: "cover",
  fill: false,
})
</script>

<template>
  <nuxt-img
    :src="props.src"
    :alt="props.alt"
    :class="props.className"
    :format="props.format"
    :quality="props.quality"
    :fill="props.fill"
    :fit="props.fit"
    :loading="props.loading"
    @load="props.onLoad"
    :width="props.width"
    :height="props.height"
  />
</template>

<style></style>
