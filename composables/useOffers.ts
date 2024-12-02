// import { getEventSlug } from "~/utils/Utils"
import { Event } from "~/models/Event"
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

type OfferContent = {
  description: string
  tnc: string[]
}

type Button = {
  label: string
  link: string
}

type OfferDisplay = {
  id: number
  title: string
  img: string
  url: string
  button: Button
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

        const sendData = data.map((item: any) => ({
          id: item.id,
          title: item.title,
          img: item.image_url,
          slug: item.slug,
          button: {
            label: item.button_name,
            link: item.link,
          },
          content: {
            description: item.description,
            tnc: item.terms_and_conditions,
          },
        }))

        // this.offers = sendData
        return sendData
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

        const sendData = data.map((item: any) => ({
          customHeading: "h2",
          id: item.id,
          title: item.title,
          img: item.image_url,
          slug: item.slug,
          button: {
            label: item.button_name,
            link: item.link,
          },
          content: {
            description: item.description,
            tnc: item.terms_and_conditions,
          },
        }))

        return sendData
      } catch (error) {
        api.handleError(error)
      }
    },
    async getDetail(slug: string, outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: `/api/v1/special-offer/${slug}`,
          params: { outlet_id },
        })

        const sendData = {
          id: data.id,
          title: data.title,
          img: data.image_url,
          slug: data.slug,
          button: {
            label: data.button_name,
            link: data.link,
          },
          content: {
            description: data.description,
            tnc: data.terms_and_conditions,
          },
          meta: {
            title: data.meta_title,
            description: data.meta_description,
          },
        }

        return sendData
      } catch (error: any) {
        if (error.response.status === 403)
          throw showError({
            statusCode: 404,
          })
        else api.handleError(error)
      }
    },
  },
})
