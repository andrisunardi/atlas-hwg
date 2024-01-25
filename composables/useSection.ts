type SectionDisplay = {
  id: number
  name: string
  price: number
  capacity: string
  max_capacity: string
  image: string
}

export const useSection = defineStore("section", {
  state: () => ({
    section: <SectionDisplay[]>[],
  }),
  actions: {
    async getSection() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/table-category",
          params: {
            outlet_id: 76,
            date: "2024-01-17",
          },
        })

        const limitedSection = data.slice(0, 4)

        this.section = await limitedSection.map((item: any) => {
          return {
            id: item.id,
            title: item.name,
            price: item.price,
            capacity: item.capacity,
            numberPeople: item.max_capacity,
            img: item.image || "/img/home/rsvp/beach-club/vvip_vip-sofa.jpg",
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
