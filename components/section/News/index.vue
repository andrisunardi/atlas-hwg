<script setup lang="ts">
import FullscreenList from "./FullscreenList.vue"
import Thumbnail from "./Thumbnail.vue"
import ThumbnailWithImages from "./ThumbnailWithImages.vue"
import ThumbnailWithList from "./ThumbnailWithList.vue"

type Props = {
  type:
    | "list"
    | "fullscreen"
    | "fullscreen-list"
    | "thumbnail"
    | "thumbnail-with-images"
    | "thumbnail-with-list"
  args: any
}
const props = defineProps<Props>()
</script>
<template>
  <div class="_sc-news">
    <div v-if="props.type === 'fullscreen-list'">
      <FullscreenList v-bind="props.args" />
    </div>
    <div v-if="props.type === 'thumbnail-with-images'">
      <ThumbnailWithImages v-bind="props.args" />
    </div>
    <div v-if="props.type === 'thumbnail-with-list'">
      <ThumbnailWithList v-bind="props.args" />
    </div>
    <div v-if="props.type === 'thumbnail'">
      <Thumbnail v-bind="props.args" />
    </div>
  </div>
</template>
