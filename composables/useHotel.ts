type HotelDisplay = {
  id: number
  title: string
  description: string
  price: number
  img: string
  inclusions: any
  benefits: any
  max_capacity: number
}

export const useHotel = defineStore("hotel", {
  state: () => ({
    hotels: <HotelDisplay[]>[],
    selectedHotel: <HotelDisplay>{},
  }),
  actions: {
    async getHotel() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/hotel",
        })

        console.log("data hotel", data)
        this.hotels = await data.map((item: any) => {
          return {
            id: item.id,
            title: item.name,
            description: item.description,
            img: item.picture,
            price: item.price,
            inclusions: item.inclusions,
            benefits: item.benefits,
            max_capacity: item.max_capacity,
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
    clickHotel(item: any) {
      this.selectedHotel = item
    },
  },
})
