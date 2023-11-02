<template>
  <ol :id="id" :class="['breadcrumb', theme, className]">
    <li class="breadcrumb-item" :key="'home-path'">
      <AntiButton variant="link" link="/">Home</AntiButton>
    </li>
    <template v-if="isObjectPath">
      <li v-for="(item, i) in path" :key="i" class="breadcrumb-item">
        <template v-if="i + 1 === path.length">
          <span>{{ item.title }}</span>
        </template>
        <template v-else>
          <RouterLink :to="item.url">{{ item.title }}</RouterLink>
        </template>
      </li>
    </template>
    <template v-else>
      <li
        v-for="(item, i) in defaultPathItems"
        :key="i"
        class="breadcrumb-item"
      >
        <template v-if="i + 1 === defaultPathItems.length">
          <span>{{ item.replace("-", " ") }}</span>
        </template>
        <template v-else>
          <AntiButton variant="link" :link="`/${item}`">{{
            item.replace("-", " ")
          }}</AntiButton>
        </template>
      </li>
    </template>
  </ol>
</template>

<script>
import { useRouter } from "vue-router"
import { RouterLink } from "vue-router"

export default {
  props: {
    id: String,
    path: [Object, String],
    className: String,
    theme: String,
  },
  setup(props) {
    const router = useRouter()
    const isObjectPath = typeof props.path === "object"
    const defaultPath = props.path || router.currentRoute.value.path
    const defaultPathItems = defaultPath.split("/").slice(1)

    return {
      isObjectPath,
      defaultPathItems,
    }
  },
}
</script>
