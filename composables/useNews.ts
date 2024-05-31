import { BEACH_CLUB_OUTLET_ID, NEWS_PRESS_RELEASE_ID } from "~/utils/Constants"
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
    async getAllNews(outlet_id: number, page: number, category: number) {
      let apiUrl

      if (category > 0)
        apiUrl = `https://atlasbeachfest.com/wp-json/wp/v2/posts?_embed&per_page=12&page=${page}&categories=${category}`
      else
        apiUrl = `https://atlasbeachfest.com/wp-json/wp/v2/posts?_embed&per_page=12&page=${page}`

      let response = await fetch(apiUrl)
      const json = await response?.json()
      const outlet =
        outlet_id === BEACH_CLUB_OUTLET_ID ? "beach-club" : "super-club"

      const totalDataHeader = response.headers.get("X-WP-Total")
      const totalData =
        totalDataHeader !== null ? parseInt(totalDataHeader, 10) : 0

      const contentData = json.map((item: any) => {
        // const category =
        //   item.categories[0] === NEWS_PRESS_RELEASE_ID
        //     ? "press-release"
        //     : "article"

        return {
          id: item.id,
          title: item.title.rendered,
          img: item.yoast_head_json.og_image[0].url,
          link: `/${outlet}/news/${item.slug}`,
          text: item.yoast_head_json.description,
          date: moment(item.date).format("ddd DD MMMM YYYY"),
        }
      })

      const sendData = { total: totalData, data: contentData }
      return sendData
    },
    async getNewsDetail(slug: string | number) {
      let response = await fetch(
        `https://atlasbeachfest.com/wp-json/wp/v2/posts?slug=${slug}`
      )
      const json = await response.json()

      const arrangeJson = json.map((item: any) => {
        return {
          categories: item.categories[0],
          content: item.content.rendered,
          date: moment(item.date).format("ddd, DD MMMM YYYY"),
          title: item.title.rendered,
          thumbnail: item.yoast_head_json.og_image[0].url,
          seo: {
            title: item.yoast_head_json.og_title,
            description: item.yoast_head_json.og_description,
            image: item.yoast_head_json.og_image[0].url,
          },
        }
      })

      return arrangeJson
    },
  },
})
