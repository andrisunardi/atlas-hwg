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

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getPartnership(outlet_id: number) {
      // /api/v1/partnership
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/partnership",
          params: {
            outlet_id: outlet_id,
          },
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
