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
const newsList: any = ref({ total: 0, data: [] })
// const category = ref(Number(route.query.category) || 0)
const category = ref(0)
const pathUrl = ref(route.path.split("?")[0])

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "all")
// const newsData = await newsStore.getAllNews(
//   BEACH_CLUB_OUTLET_ID,
//   page.value,
//   category.value
// )

const listTabData = await newsStore.getListTabCategory()

const newsData = await newsStore.getAllNews(
  BEACH_CLUB_OUTLET_ID,
  page.value,
  category.value,
  pathUrl.value
)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})

const handlePagination = (data: any) => {
  window.scrollTo({
    top: 300,
    behavior: "smooth",
  })
  router.push({ query: { page: data, category: category.value } })
}

const handleCategory = (data: any, slug: any) => {
  router.push({ path: slug, query: { page: 1, category: data } })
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
      pathUrl.value = route.path.split("?")[0]
      const newsData = await newsStore.getAllNews(
        BEACH_CLUB_OUTLET_ID,
        Number(val.page),
        Number(val.category),
        route.path.split("?")[0]
      )

      newsList.value = newsData
    }
  }
)
</script>

<template>
  <div>
    <PagesNewsBanner
      v-if="pagedata"
      :data="newsBannerData(pagedata, pathUrl)"
    />
    <PagesNewsTab
      :data="listTabData"
      :active="category"
      :handleClick="handleCategory"
    />
    <PagesNewsForYou :data="newsListData(newsList.data)" />

    <section v-if="newsList.total" class="pb-main VuePagination">
      <div class="container">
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
