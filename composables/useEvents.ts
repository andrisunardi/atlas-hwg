// import { getEventSlug } from "~/utils/Utils"
import { Event } from "~/models/Event"
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"
import moment from "moment"

type EventDisplay = {
  img: string
  title: string
  label: string
  theme: string
  // link: string
  outlet: string
  description: string
  terms_and_condition: string
  apple_music: string
  spotify: string
  youtube: string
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
        console.log("data", data)
        const events: Event[] = data.map((item: any) => Event.fromJson(item))
        const limitedEvents = events.slice(0, 4)

        this.events = limitedEvents.map((item) => {
          // const slug = getEventSlug(item.name, item.event_date)
          return {
            img: item.imageUrl,
            title: item.name,
            label: moment(item.event_date).format("ddd DD MMMM YYYY"),
            outlet: item.outlet_name,
            theme: item.outlet == BEACH_CLUB_OUTLET_ID ? "dark" : "light",
            // link: `https://reservation.atlasbeachfest.com/events/${item.id}/${slug}`,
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
            label: item.event_date.format("ddd DD MMMM YYYY"),
            outlet: item.outlet_name,
            theme: item.outlet == BEACH_CLUB_OUTLET_ID ? "dark" : "light",
            // link: `https://reservation.atlasbeachfest.com/events/${item.id}/${slug}`,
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
