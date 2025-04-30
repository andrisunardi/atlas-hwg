type HotelDisplay = {
  id: number
  title: string
  description: string
  price: number
  img: string
  inclusions: any
  benefits: any
  max_capacity: number
  type_text: string
  type: number
}

type HotelForm = {
  name: string
  hotel_id: number
  type: number
  package: string
}

interface SubmitData {
  hotel_id: number | null
  type: number
  name: string
  phone: string
  email: string
  package: string
  arrival_date: string
  pax: number
  notes: string
}

export const useHotel = defineStore("hotel", {
  state: () => ({
    hotels: <HotelDisplay[]>[],
    selectedHotel: <HotelDisplay>{},
    formHotel: <HotelForm>{},
  }),
  persist: {
    storage: persistedState.localStorage,
  },
  actions: {
    async getHotel() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/hotel",
        })

        const sendData = await data.map((item: any) => {
          return {
            id: item.id,
            title: item.name,
            description: item.description,
            img: item.picture,
            images: item?.images,
            price: item.price,
            inclusions: item.inclusions,
            benefits: item.benefits,
            max_capacity: item.max_capacity,
            type_text: item.type_text,
            type: item.type,
            tnc: item.terms_and_conditions,
          }
        })

        return sendData
      } catch (error) {
        api.handleError(error)
      }
    },
    async handleSubmit(postData: SubmitData) {
      const api = useApi()
      const nuxtApp = useNuxtApp()

      try {
        const { data } = await api.post({
          url: "/api/v1/hotel/inquiry",
          params: postData,
        })

        return data
      } catch (error: any) {
        const { name, phone, email, arrival_date } = error.response.data

        const listError = [
          ...(name || []),
          ...(phone || []),
          ...(email || []),
          ...(arrival_date || []),
        ]

        if (listError.length > 0) {
          nuxtApp?.$toast["error"](
            `<b>OOPS! SOMETHING WENT WRONG.</b>\n${listError[0]}`
          )

          return
        }
        api.handleError(error)
      }
    },
    clickHotel(item: any) {
      this.selectedHotel = item
    },
    clickForm() {
      this.formHotel = {
        name: this.selectedHotel.title,
        type: this.selectedHotel.type,
        package: this.selectedHotel.type_text,
        hotel_id: this.selectedHotel.id,
      }
    },
  },
})
