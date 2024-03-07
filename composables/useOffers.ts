// import { getEventSlug } from "~/utils/Utils"
import { Event } from "~/models/Event"
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

type OfferContent = {
  description: string
  tnc: string[]
}

type OfferDisplay = {
  id: number
  title: string
  img: string
  link: string
  content: OfferContent
}

export const useOffers = defineStore("offers", {
  state: () => ({
    offers: <OfferDisplay[]>[],
  }),
  actions: {
    async getFeatured(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/special-offer/promoted",
          params: { outlet_id },
        })

        this.offers = data.map((item: any) => ({
          id: item.id,
          title: item.title,
          img: item.image_url,
          link: item.link,
          content: {
            description: item.description,
            tnc: item.terms_and_conditions,
          },
        }))
      } catch (error) {
        api.handleError(error)
      }
    },
    async getList(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/special-offer",
          params: { outlet_id },
        })

        this.offers = data.map((item: any) => ({
          id: item.id,
          title: item.title,
          img: item.image_url,
          link: item.link,
          content: {
            description: item.description,
            tnc: item.terms_and_conditions,
          },
        }))
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
