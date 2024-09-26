<script setup lang="ts">
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"
import { newsBannerData, newsListData } from "@/data/beach-club/news"

const listTab = [
  { name: "All", target: 0 },
  { name: "Press Release", target: 124 },
  { name: "Article", target: 132 },
]

const route = useRoute()
const router = useRouter()

const newsStore = useNews()
const _page = usePage()

const page = ref(Number(route.query.page || 1))
const newsList = ref({ total: 0, data: [] })
const category = ref(Number(route.query.category) || 0)

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "news")
const newsData = await newsStore.getAllNews(
  BEACH_CLUB_OUTLET_ID,
  page.value,
  category.value
)

console.log("newsData", newsData)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})

const handlePagination = (data: any) => {
  console.log("data", data)
  window.scrollTo({
    top: 300,
    behavior: "smooth",
  })
  router.push({ query: { page: data, category: category.value } })
}

const handleCategory = (data: any) => {
  router.push({ query: { page: 1, category: data } })
}

onBeforeMount(() => {
  newsList.value = newsData
})

watch(
  () => route.query,
  async (val) => {
    if (val) {
      page.value = Number(val.page)
      category.value = Number(val.category)

      const newNewsData = await newsStore.getAllNews(
        BEACH_CLUB_OUTLET_ID,
        Number(val.page),
        Number(val.category)
      )

      newsList.value = newNewsData
    }
  }
)
</script>

<template>
  <div>
    <PagesNewsBanner v-if="pagedata" :data="newsBannerData(pagedata)" />
    <PagesNewsTab
      :data="listTab"
      :active="category"
      :handleClick="handleCategory"
    />
    <PagesNewsForYou :data="newsListData(newsList.data)" />

    <section v-if="newsList.total" class="pb-main VuePagination">
      <div class="container">
        <!-- <Pagination
          v-model="page"
          :records="newsList.total"
          :per-page="12"
          @paginate="handlePagination"
          :options="{ chunk: 5 }"
        /> -->
        <vue-awesome-paginate
          :total-items="newsList.total"
          :items-per-page="12"
          :max-pages-shown="5"
          v-model="page"
          @click="handlePagination"
        />
      </div>
    </section>
  </div>
</template>
