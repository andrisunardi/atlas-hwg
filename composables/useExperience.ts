// import { getEventSlug } from "~/utils/Utils"
import moment from "moment-timezone"
import { json } from "stream/consumers"

interface DisplayExperience {
  id: number
  name: string
  benefits: string[]
  description: string
  image_url: string
  is_promoted: boolean
  is_show: boolean
  maximum_capacity: number
  price: number
  price_weekday: number
  price_weekend: number
  sub_title: string
  title: string
  type: number
  type_text: string
  with_kids: boolean
}

interface DisplayPublicSpace {
  img: string
  title: string
  label: string
  text: string
  linkInquiry: string
  location: string
}
export const useExperience = defineStore("experience", {
  state: () => ({
    socialHub: <DisplayPublicSpace[]>[],

    experienceDetail: <DisplayExperience>{},
    selectedExperience: <DisplayExperience>{},
  }),
  actions: {
    async getListPublicSpace(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/public-space",
          params: { outlet_id },
        })

        console.log("data exp", data)
        this.socialHub = data.map((item: any) => {
          // const slug = getEventSlug(item.name, item.event_date)
          return {
            img: item?.image_url,
            title: item?.name,
            label: item?.location,
            text: item?.description,
            linkInquiry: item?.link,
            location: item?.link_view_location_360,
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },

    async getExperienceDetail(id: number) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: `api/v1/table/category/view/${id}?date=${moment().format(
            "YYYY-MM-DD"
          )}`,
        })

        console.log("data experience", data)

        this.experienceDetail = data
        return {
          id: data?.id,
          name: data?.string,
          benefits: data?.benefits,
          description: data?.description,
          image_url: data?.image_url,
          is_promoted: data?.is_promoted,
          is_show: data?.is_show,
          maximum_capacity: data?.maximum_capacity,
          price: data?.price,
          price_weekday: data?.price_weekday,
          price_weekend: data?.price_weekend,
          sub_title: data?.sub_title,
          title: data?.title,
          type: data?.type,
          type_text: data?.type_text,
          with_kids: data?.with_kids,
        }
      } catch (error) {
        api.handleError(error)
      }
    },
    clickExperience(data: any) {
      console.log("clickExperience clickExperience", data)
      this.selectedExperience = data
    },
  },
})
