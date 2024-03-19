type StoriesDisplay = {
  id: number
  title: string
  username: string
  text: string
  img: string
  age: number
  category: string
}

export const usePrivateBookings = defineStore("privateBookings", {
  state: () => ({
    stories: <StoriesDisplay[]>[],
  }),
  actions: {
    async getStories(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/testimony",
          params: { outlet_id },
        })

        console.log("data stories", data)
        this.stories = await data.map((item: any) => {
          return {
            id: item.id,
            title: item.name,
            username: item.username,
            img: item.image_url,
            text: item.description,
            link: item.link,
            age: item.age,
            category: item.category.name,
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
