<template>
  <div
    :class="`image ratio ${ratio} ${ratioClassName}`"
    :id="id"
    @click="onClick"
    role="presentation"
  >
    <div class="outer-content">
      <div class="inner-content">
        <AntiImage
          :src="src"
          :alt="alt"
          :className="className"
          :priority="priority"
          :quality="quality"
          :fill="fill"
          :sizes="sizes"
          v-bind="$attrs"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "RatioImage",
  props: {
    ratio: {
      type: String,
      default: "r-16-9",
    },
    ratioClassName: String,
    className: String,
    priority: Number,
    onClick: Function,
    id: {
      type: String,
      required: false,
    },
    src: {
      type: String,
      required: true,
    },
    alt: {
      type: String,
      default: "Nuxt Image alt",
    },
    format: {
      type: String,
      default: "webp",
    },
    onLoad: {
      type: Function, // doSomethingOnLoad
      default: () => {},
    },
    quality: {
      type: Number,
      default: 80,
    },
    fit: {
      type: String,
      default: "cover", // contain, fill, inside, outside
    },
    fill: {
      type: Boolean,
      default: false,
    },
    sizes: {
      type: String, // "sm:100vw md:50vw lg:400px"
      default: "sm:100vw md:50vw lg:1200px",
    },
    loading: {
      type: String,
      default: "lazy",
    },
    width: {
      type: String,
    },
    height: {
      type: String,
    },
  },
}
</script>

<style scoped>
/* Add any necessary CSS styles */
</style>
