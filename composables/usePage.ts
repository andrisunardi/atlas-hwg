export const usePage = defineStore("page", {
  state: () => ({
    page: {},
  }),
  actions: {
    async getPage(outlet_id: number, slug: string) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/page",
          params: {
            outlet_id: outlet_id,
            slug: slug,
          },
        })

        console.log("pagedata", data)

        this.page = data
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
