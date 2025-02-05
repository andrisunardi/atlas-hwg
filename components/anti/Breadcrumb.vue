<template>
  <ol :id="id" :class="['breadcrumb', theme, className]">
    <li v-if="!noRootUrl" class="breadcrumb-item" :key="'home-path'">
      <AntiButton variant="link" :link="homeLink">Home</AntiButton>
    </li>
    <template v-if="isObjectPath">
      <li v-for="(item, i) in path" :key="i">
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
        <template v-if="i + 1 >= defaultPathItems.length">
          <span class="last-slug">{{ item.replaceAll("-", " ") }}</span>
        </template>
        <template v-else>
          <AntiButton
            variant="link"
            :link="`${
              noRootUrl || homePathDefault ? '' : homeLink
            }/${defaultPathItems.slice(0, i + 1).join('/')}`"
          >
            {{ item.replaceAll("-", " ") }}
          </AntiButton>
        </template>
      </li>
    </template>
  </ol>
</template>

<script>
import { useRouter } from "vue-router"
import { RouterLink } from "vue-router"
import { boolean } from "yup"

export default {
  props: {
    id: String,
    path: [Object, String],
    className: String,
    theme: String,
    noRootUrl: boolean,
    homePathDefault: String,
  },
  setup(props) {
    const router = useRouter()
    const isObjectPath = typeof props.path === "object"
    const defaultPath = props.path || ""
    const defaultPathItems = defaultPath.split("/").slice(1)

    function breadcrumbHome() {
      const rootpath = router.currentRoute.value.path

      if (rootpath.includes("super-club")) {
        return "/super-club"
      } else if (rootpath.includes("beach-club")) {
        return "/beach-club"
      }
      return props.homePathDefault ?? ""
    }

    const homeLink = breadcrumbHome()

    return {
      homeLink,
      isObjectPath,
      defaultPathItems,
      noRootUrl: props.noRootUrl,
      homePathDefault: props.homePathDefault,
    }
  },
}
</script>
