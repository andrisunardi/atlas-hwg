// type HomeTableDisplay = {
//   id: number
//   name: string
//   price: number
//   capacity: string
//   max_capacity: string
//   image: string
// }

export const useHome = defineStore("home", {
  state: () => ({
    dayPass: {},
    outlet: {},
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

        this.dayPass = data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getOutlet(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: `/api/v1/outlet/${outlet_id}`,
        })

        console.log("data", data)

        this.outlet = data
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
