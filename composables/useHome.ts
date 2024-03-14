type HomeTableDisplay = {
  id: number
  name: string
  price: number
  capacity: string
  max_capacity: string
  image: string
}

export const useHome = defineStore("home", {
  state: () => ({
    dayPass: {},
  }),
  actions: {
    async getDayPass(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/table/general-admission",
          params: {
            outlet_id,
          },
        })

        console.log("data", data)

        this.dayPass = data
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
