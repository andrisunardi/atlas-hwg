import moment from "moment-timezone"

type TableDisplay = {
  id: number
  name: string
  description: string
  price: number
  maximum_capacity: string
  image_url: string
  benefits: any
  button: any
  // table_categories: any
}

export const useSection = defineStore("section", {
  state: () => ({
    section: <TableDisplay[]>[],
    selectedSection: <TableDisplay>{},
  }),
  actions: {
    async getSection(outlet_id: number, is_promoted: boolean = false) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/table/category",
          params: {
            outlet_id,
            is_promoted: is_promoted ? 1 : 0,
            date: moment().format("YYYY-MM-DD"),
          },
        })

        // this.section = data
        return data
        // this.section = await data.map((item: any) => {
        //   return {
        //     id: item.id,
        //     title: item.name,
        //     description: item.description,
        //     price: item.price,
        //     capacity: item.maximum_capacity,
        //     numberPeople: item.maximum_capacity,
        //     inclusions: item.benefits,
        //     img: item.image_url,
        //     // table_categories: item.table_categories,
        //   }
        // })
      } catch (error) {
        api.handleError(error)
      }
    },
    async getLVL3() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/table/private-room?outlet_id=102",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    clickSection(item: any) {
      this.selectedSection = item
    },
  },
})
