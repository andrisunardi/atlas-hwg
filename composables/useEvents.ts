// import { getEventSlug } from "~/utils/Utils"
import { Event } from "~/models/Event"
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"
import moment, { Moment } from "moment"

type EventDisplay = {
  img: string
  image_url: string
  title: string
  date: Moment
  label: string
  theme: string
  outlet: string
  description: string
  terms_and_condition: string
  apple_music: string
  spotify: string
  youtube: string
  watch_teaser: string
  className: string
}

export const useEvents = defineStore("events", {
  state: () => ({
    events: <EventDisplay[]>[],
    selectedEvent: <EventDisplay>{},
  }),
  actions: {
    async getFeatured(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/relay/whats-ons/events/hot",
          params: { outlet_id },
        })
        const events: Event[] = data.map((item: any) => Event.fromJson(item))
        const limitedEvents = events.slice(0, 4)

        console.log("events", events)

        this.events = limitedEvents.map((item) => {
          // const slug = getEventSlug(item.name, item.event_date)
          return {
            img: item.imageUrl,
            title: item.name,
            date: item.event_date,
            label: moment(item.event_date).format("ddd DD MMMM YYYY"),
            outlet: item.outlet_name,
            theme: item.outlet == BEACH_CLUB_OUTLET_ID ? "dark" : "light",
            watch_teaser: item.url,
            description: item.description,
            terms_and_condition: item.terms_and_condition,
            apple_music: item.apple_music,
            spotify: item.spotify,
            youtube: item.youtube,
            className: "hover-anim cursor-pointer",
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
    async getList(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/relay/whats-ons/events",
          params: { outlet_id },
        })
        const events: Event[] = data.map((item: any) => Event.fromJson(item))

        this.events = events.map((item) => {
          // const slug = getEventSlug(item.name, item.event_date)
          return {
            img: item.imageUrl,
            title: item.name,
            label: item.event_date.format("ddd, DD MMM YYYY"),
            outlet: item.outlet_name,
            theme: item.outlet == BEACH_CLUB_OUTLET_ID ? "dark" : "light",
            watch_teaser: item.url,
            description: item.description,
            terms_and_condition: item.terms_and_condition,
            apple_music: item.apple_music,
            spotify: item.spotify,
            youtube: item.youtube,
            className: "hover-anim cursor-pointer",
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
    clickEvent(item: any) {
      this.selectedEvent = item
    },
  },
})
