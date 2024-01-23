interface DisplayNews {
  id: number
  title: string
  slug: string
  description: string
  date: string
}

export const useNews = defineStore("news", {
  state: () => ({
    allNews: [],
    displayNews: <DisplayNews[]>[],
    selectedNews: null,
  }),
  actions: {
    async getAllNews() {
      let response = await fetch(
        "https://atlasbeachfest.com/wp-json/wp/v2/posts?_embed"
      )
      const json = await response?.json()
      this.displayNews = json.map((item: any) => ({
        id: item.id,
        title: item.title.rendered,
        slug: item.slug,
        description: item.yoast_head_json.description,
        date: item.data,
      }))
    },
    async getNewsByPage(page: string | number) {
      let response = await fetch(
        `https://atlasbeachfest.com/wp-json/wp/v2/posts?page=${page}`
      )
      const json = await response?.json()
      let newdisplayNews = json.map((item: any) => ({
        id: item.id,
        title: item.title.rendered,
        slug: item.slug,
        description: item.yoast_head_json.description,
        date: item.data,
      }))
      this.displayNews = [...this.displayNews, ...newdisplayNews]
    },
    async getNewsDetail(id: string | number) {
      let response = await fetch(
        `https://atlasbeachfest.com/wp-json/wp/v2/posts/${id}`
      )
      const json = await response.json()
      this.selectedNews = json
    },
  },
})
