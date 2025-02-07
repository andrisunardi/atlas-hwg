// import { BEACH_CLUB_OUTLET_ID, NEWS_PRESS_RELEASE_ID } from "~/utils/Constants"
import moment from "moment-timezone"

interface DisplayNews {
  id: number
  title: string
  img: string
  slug: string
  text: string
  date: string
  link: string
}

interface SelectedNews {
  categories: number
  content: string
  date: string
  title: string
  thumbnail: string
  seo: any
}

export const useNews = defineStore("news", {
  state: () => ({
    displayNews: <DisplayNews[]>[],
    totalData: 0,
    selectedNews: <SelectedNews[]>[],
  }),
  actions: {
    async getAllNews(
      outlet_id: number,
      page: number,
      news_category_id: number,
      linkUrl: string
    ) {
      const api = useApi()
      try {
        const { response } = await api.get({
          url: "/api/v1/news",
          params: {
            page,
            paginate: "12",
            news_category_id: news_category_id === 0 ? "" : news_category_id,
          },
        })

        const newsData: any = response?.value?.data
        const totalData = response?.value?.meta?.total

        const contentData = await newsData?.map((item: any) => {
          return {
            id: item?.id,
            title: item?.title,
            img: item.image_url,
            link: `${linkUrl}/${item?.slug}`,
            text: item?.meta_description,
            date: moment(item?.created_at).format("ddd DD MMMM YYYY"),
          }
        })
        const sendData: any = { total: totalData, data: contentData }

        return sendData
      } catch (error) {
        api.handleError(error)
      }
    },
    // async getAllNews(outlet_id: number, page: number, category: number) {
    //   let apiUrl = `https://news.atlasbeachfest.com/wp-json/wp/v2/posts?_embed&per_page=12&page=${page}${
    //     category > 0 ? `&categories=${category}` : ""
    //   }`

    //   let response = await fetch(apiUrl)
    //   const json = await response?.json()

    //   const totalDataHeader = response.headers.get("X-WP-Total")
    //   const totalData =
    //     totalDataHeader !== null ? parseInt(totalDataHeader, 10) : 0

    //   const contentData = json.map((item: any) => {
    //     return {
    //       id: item?.id,
    //       title: item?.title?.rendered,
    //       // img: "/img/bg_default.jpg",
    //       img: item.yoast_head_json.og_image[0].url,
    //       link: `/news/${item?.slug}`,
    //       text: item?.yoast_head_json?.og_description,
    //       date: moment(item?.date).format("ddd DD MMMM YYYY"),
    //     }
    //   })

    //   // const contentData = json.map((item: any) => item)

    //   const sendData = { total: totalData, data: contentData }
    //   return sendData
    // },
    async getNewsDetail(slug: string | number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: `/api/v1/news/${slug}`,
        })

        const contentData: any = {
          content: data?.body,
          date: moment(data?.created_at).format("ddd, DD MMMM YYYY"),
          title: data?.title,
          thumbnail: data?.image_url,
          scriptFaq: data?.html_box,
          categories: data?.category?.id,
          writer: data?.writer,
          // thumbnail: "/img/bg_default.jpg",
          seo: {
            title: data?.meta_title,
            description: data?.meta_description,
            image: data?.image_url,
            keywords: data?.keywords,
            // image: "/img/bg_default.jpg",
          },
        }

        return contentData
      } catch (error) {
        api.handleError(error)
      }
    },
    // async getNewsDetail(slug: string | number) {
    //   let response = await fetch(
    //     `https://news.atlasbeachfest.com/wp-json/wp/v2/posts?slug=${slug}`
    //   )
    //   const json = await response.json()

    //   const arrangeJson = json.map((item: any) => {
    //     return {
    //       categories: item?.categories[0],
    //       content: item?.content?.rendered,
    //       date: moment(item?.date).format("ddd, DD MMMM YYYY"),
    //       title: item?.title?.rendered,
    //       thumbnail: item.yoast_head_json.og_image[0].url,
    //       // thumbnail: "/img/bg_default.jpg",
    //       seo: {
    //         title: item?.yoast_head_json?.og_title,
    //         description: item?.yoast_head_json?.og_description,
    //         image: item?.yoast_head_json?.og_image[0]?.url,
    //         // image: "/img/bg_default.jpg",
    //       },
    //     }
    //   })

    //   return arrangeJson
    // },
    async getListTabCategory() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: `/api/v1/news/category`,
        })

        const listTabData = data.map((data: any) => {
          return { name: data.name, target: data.id, slug: data.slug }
        })
        return listTabData
        // return [{ name: "All", target: 0, slug: "all" }, ...listTabData]
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
