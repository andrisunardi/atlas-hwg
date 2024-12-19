<script setup lang="ts">
type Props = {
  controls?: boolean
  id?: string
  poster?: string
  autoPlay?: boolean
  loop?: boolean
  muted?: boolean
  preload?: string
  playsInline?: boolean
  className?: string
  type?: string
  videoSrc: string
}

const props = withDefaults(defineProps<Props>(), {
  controls: false,
  className: "",
  autoPlay: true,
  loop: true,
  muted: true,
  playsInline: true,
  preload: "auto",
  type: "video/mp4",
})
</script>

<template>
  <video
    :controls="controls"
    :id="props.id"
    :class="['anti-video', props.className]"
    :poster="props.poster"
    data-setup="{}"
    :autoplay="props.autoPlay"
    :loop="props.loop"
    :muted="props.muted"
    :preload="props.preload"
    :playsinline="props.playsInline"
  >
    <source :src="props.videoSrc" :type="props.type" />
    <track kind="captions" />
  </video>
</template>
