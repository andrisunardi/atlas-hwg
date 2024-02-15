type SectionDisplay = {
  id: number
  title: string
  description: string
  price: number
  capacity: string
  numberPeople: string
  img: string
  inclusions: any
}

export const useSection = defineStore("section", {
  state: () => ({
    section: <SectionDisplay[]>[],
    selectedSection: <SectionDisplay>{},
  }),
  actions: {
    async getSection(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/atlas-table",
          params: {
            outlet_id,
          },
        })

        this.section = await data.map((item: any) => {
          return {
            id: item.id,
            title: item.name,
            description: item.description,
            price: item.price,
            capacity: item.capacity,
            numberPeople: item.max_capacity,
            inclusions: item.inclusions,
            img: item.image_url,
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
    async getLVL3() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/atlas-table/private-room?outlet_id=102",
        })

        console.log("data", data)

        return await data
      } catch (error) {
        api.handleError(error)
      }
    },
    clickSection(item: any) {
      this.selectedSection = item
    },
  },
})
