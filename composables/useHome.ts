// type HomeTableDisplay = {
//   id: number
//   name: string
//   price: number
//   capacity: string
//   max_capacity: string
//   image: string
// }

export type Announcement = {
  title: string
  description: string
  image_url: string
  is_active: boolean
  button_name: string
  link: string
}

export const useHome = defineStore("home", {
  state: () => ({
    dayPass: {},
    outlet: {},
    announcement: <Announcement>{},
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

        // this.dayPass = data
        return data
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

        this.outlet = data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getAnnoncement(outlet_id: number) {
      // https://dev-panelcustomer-atlas.holywings.id/api/v1/announcement?outlet_id=76
      const api = useApi()
      try {
        const { data } = await api.get({
          url: `/api/v1/announcement`,
          params: {
            outlet_id,
          },
        })

        // this.announcement = data
        return data
      } catch (error) {
        return error
        // api.handleError(error)
      }
    },
    async resetAnnouncment() {
      this.announcement = { ...this.announcement, is_active: false }
    },
  },
})
