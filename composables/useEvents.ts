import { getEventSlug } from "~/utils/Utils"
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"
import moment, { Moment } from "moment"

type EventDisplay = {
  img: string
  title: string
  label: string
  theme: string
  link: string
  description: string
  outlet_name: string
  terms_conditions: string | null
}

export const useEvents = defineStore("events", {
  state: () => ({
    allEvents: <EventDisplay[]>[],
    featuredEvents: <EventDisplay[]>[],
    selectedEvent: <EventDisplay>{},
  }),
  getters: {
    allEventsGetter: (state) => state.allEvents,
    featuredEventsGetter: (state) => state.featuredEvents,
  },
  actions: {
    async getAllEvents(type: "featured" | "all") {
      const api = useApi()
      try {
        const { data } = await api.get({
          url:
            type === "featured"
              ? "/api/v1/relay/whats-ons/events/hot"
              : "/api/v1/relay/whats-ons/events",
        })
        const newParseEvent = data?.map((item: any) => {
          const slug = getEventSlug(item.title, moment(item.event_date))
          return {
            img: item.imageUrl,
            title: item.name,
            label: moment(item.event_date).format("ddd DD MMMM YYYY"),
            theme: item.outlet == BEACH_CLUB_OUTLET_ID ? "dark" : "light",
            link: `https://reservation.atlasbeachfest.com/events/${item.id}/${slug}`,
            description: item.description,
            outlet_name: item.outlet.name,
            terms_conditions: item.terms_conditions,
          }
        })
        if (type === "featured") {
          this.featuredEvents = newParseEvent.slice(0, 4)
        } else {
          this.allEvents = newParseEvent
        }
      } catch (error) {
        api.handleError(error)
      }
    },
    clickEventCard(payload: EventDisplay) {
      this.selectedEvent = payload
    },
  },
})
//
