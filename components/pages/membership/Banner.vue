<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const { data } = defineProps(["data"])

const [target, anim, targetIsVisible] = useScrollAnim()
</script>
<template>
  <AntiCover
    breadcrumb="/membership"
    variant="basic"
    :img="data?.image_url"
    imgHeight="h-500px"
    imgOverlay="10"
    label=""
    :title="data?.title"
    titleClassName="text-uppercase w-md-650px"
    :text="data?.sub_title"
    labelClassName="cover-label"
    contentMaxWidth="w-100"
    contentPosition="bottom-left"
    ref="target"
  >
    <div class="overflow-hidden mb-5">
      <AntiButton
        variant="link-alt"
        :class-name="anim(11, 'slideInUp')"
        link="/beach-club/membership/benefits"
      >
        Membership Beneftis
      </AntiButton>
    </div>
  </AntiCover>
</template>

<style></style>
