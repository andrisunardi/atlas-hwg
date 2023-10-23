import { getEventSlug } from "~/utils/Utils"
import { Event } from "~/models/Event"
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

type EventDisplay = {
  img: string
  title: string
  label: string
  theme: string
  link: string
}

export const useHome = defineStore("home", {
  state: () => ({
    events: <EventDisplay[]>[],
  }),
  actions: {
    async getFeatured() {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/relay/whats-ons/events/hot",
        })

        const events: Event[] = data.map((item: any) => Event.fromJson(item))
        const limitedEvents = events.slice(0, 4)
        this.events = limitedEvents.map((item) => {
          const slug = getEventSlug(item.name, item.event_date)

          return {
            img: item.imageUrl,
            title: item.name,
            label: item.event_date.format("ddd DD MMMM YYYY"),
            theme: item.outlet == BEACH_CLUB_OUTLET_ID ? "dark" : "light",
            link: `https://reservation.atlasbeachfest.com/events/${item.id}/${slug}`,
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
