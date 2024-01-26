<script setup lang="ts">
import { NIGHT_CLUB_OUTLET_ID } from "~/utils/Constants"
import { newsBannerData, newsListData } from "@/data/super-club/news"

definePageMeta({
  layout: "dark",
})

const route = useRoute()
const router = useRouter()

const newsStore = useNews()

const page = ref(Number(route.query.page || 1))
const category = ref(Number(route.query.category) || 0)

const listTab = [
  {
    name: "All",
    target: 0,
  },
  {
    name: "Press Release",
    target: 124,
  },
  {
    name: "Article",
    target: 132,
  },
]

const handlePagination = (data: any) => {
  window.scrollTo({
    top: 300,
    behavior: "smooth",
  })
  router.push({ query: { page: data, category: category.value } })
}

const handleCategory = (data: any) => {
  router.push({ query: { page: 1, category: data } })
}

onMounted(() => {
  newsStore.getAllNews(NIGHT_CLUB_OUTLET_ID, page.value, category.value)
})

watch(
  () => route.query,
  (val) => {
    if (val) {
      page.value = Number(val.page)
      category.value = Number(val.category)

      newsStore.getAllNews(
        NIGHT_CLUB_OUTLET_ID,
        Number(val.page),
        Number(val.category)
      )
    }
  }
)
</script>

<template>
  <div>
    <AntiSeo title="News | Atlas Beach Fest" />
    <PagesNewsBanner :data="newsBannerData()" />

    <PagesNewsTab
      :data="listTab"
      :active="category"
      :handleClick="handleCategory"
    />

    <PagesNewsForYou :data="newsListData(newsStore.displayNews)" />

    <section class="pb-main">
      <div class="container">
        <Pagination
          v-model="page"
          :records="newsStore.totalData"
          :per-page="12"
          @paginate="handlePagination"
          :options="{ chunk: 5 }"
        />
      </div>
    </section>
  </div>
</template>
