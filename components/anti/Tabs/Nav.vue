<script setup lang="ts">
type Props = {
  variant: "" | "underline" | "capsule"
  theme?:
    | "primary"
    | "secondary"
    | "success"
    | "info"
    | "warning"
    | "danger"
    | "light"
    | "dark"
  data: {
    name: string
    target: string
  }[]
  scrollable?: boolean
  scrollableFade?: boolean
  className?: string
  wrapperClassName?: string
  activeTab?: string
  idPrefix: string
  setActiveTab?: any
}

const props = withDefaults(defineProps<Props>(), {
  variant: "underline",
  theme: "primary",
  scrollable: true,
  scrollableFade: false,
  className: "",
  wrapperClassName: "",
})
</script>
<template>
  <div
    :class="[
      'nav-' + props.variant + '-wrapper',
      props.scrollable ? 'nav-scrollable-wrapper' : '',
      props.scrollableFade ? 'scrollable-fade' : '',
      props.wrapperClassName,
    ]"
  >
    <div :class="[props.scrollable ? 'nav-scrollable' : '']">
      <ul
        :class="[
          'nav',
          'nav-' + props.variant,
          'nav-theme-' + props.theme,
          props.className,
        ]"
        role="tablist"
      >
        <li v-for="(item, i) in props.data" :key="item.target" class="nav-item">
          <div
            :id="idPrefix + '__' + item.target"
            :class="[
              'nav-link text-uppercase',
              item.target === props.activeTab ? 'active' : '',
            ]"
            :data-tab-target="'#' + item.target"
            role="tab"
            @click="setActiveTab(item.target)"
            :tabindex="i"
          >
            {{ item.name }}
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style></style>
