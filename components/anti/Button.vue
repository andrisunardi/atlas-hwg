<script setup lang="ts">
import type { RouteLocationRaw } from ".nuxt/vue-router"
type Props = {
  variant:
    | ""
    | "primary"
    | "secondary"
    | "outline-primary"
    | "outline-secondary"
    | "info"
    | "outline-info"
    | "danger"
    | "outline-danger"
    | "success"
    | "outline-success"
    | "link"
    | "link-alt"
    | "link-secondary"
    | "outline-light"
  iconLeft?: string
  iconRight?: string
  link?: string | Object
  target?: "" | "_blank" | "_self" | "_parent" | "_top"
  size?: "sm" | "lg" | ""
  className?: string | string[]
  id?: string
  children?: string | string[] | Record<string, any>
  type?: "button" | "submit" | "reset"
  disabled?: boolean
}

// const props = defineProps<Props>()
const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "",
  type: "button",
  target: "_self",
})

const emit = defineEmits(["click"])

const btnSize = computed(() => {
  if (props.size !== "") {
    return `btn-${props.size}`
  }
  return ""
})

const btnVariant = computed(() => {
  if (props.variant !== "") {
    return `btn-${props.variant}`
  }
  return ""
})
</script>

<template>
  <NuxtLink
    v-if="props.link"
    :to="props.link"
    :target="props.target"
    :class="[
      'btn',
      btnVariant,
      btnSize,
      props.iconLeft ? 'btn-ic-left' : '',
      props.iconRight ? 'btn-ic-right' : '',
      props.className,
    ]"
    :id="props.id"
    @click="emit('click')"
    :disabled="props.disabled"
  >
    <span>
      <i
        v-if="typeof props.iconLeft === 'string'"
        :class="[props.iconLeft, 'el-ai-before']"
      />
      <slot />
      <i
        v-if="typeof props.iconRight === 'string'"
        :class="[props.iconRight, 'el-ai-after']"
      />
    </span>
    <div class="el-block" />
    <div class="el-loader" />
  </NuxtLink>
  <button
    v-else
    :type="props.type"
    :class="[
      'btn',
      btnVariant,
      btnSize,
      props.iconLeft ? 'btn-ic-left' : '',
      props.iconRight ? 'btn-ic-right' : '',
      props.className,
    ]"
    :id="props.id"
    @click="emit('click')"
    :disabled="props.disabled"
  >
    <span>
      <i
        v-if="typeof props.iconLeft === 'string'"
        :class="[props.iconLeft, 'el-ai-before']"
      />
      <slot />
      <i
        v-if="typeof props.iconRight === 'string'"
        :class="[props.iconRight, 'el-ai-after']"
      />
    </span>
    <div class="el-block" />
    <div class="el-loader" />
  </button>
</template>

<style scoped>
/* Add any necessary component styles here */
</style>
