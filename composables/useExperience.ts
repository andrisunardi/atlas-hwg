import moment from "moment-timezone"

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

    async getExperienceDetail(id: string) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: `api/v1/table/category/view/${id}?date=${moment().format(
            "YYYY-MM-DD"
          )}`,
        })

        return data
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
