// import { getEventSlug } from "~/utils/Utils"
import { Event } from "~/models/Event"
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"
import moment from "moment-timezone"
import { EventDisplay } from "~/utils/types/Reservation"

export const useEvents = defineStore("events", {
  state: () => ({
    events: <EventDisplay[]>[],
    eventDetail: <EventDisplay>{},
    selectedEvent: <EventDisplay>{},
  }),
  actions: {
    async getFeatured(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/event/promoted",
          params: { outlet_id },
        })

        const events: Event[] = data.map((item: any) => Event.fromJson(item))
        const limitedEvents = events.slice(0, 4)

        const sendData = limitedEvents.map((item: any) => {
          // const slug = getEventSlug(item.name, item.event_date)
          return {
            id: item.id,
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
            general_admission_url: item.generalAdmissionUrl,
            spotify: item.spotify,
            youtube: item.youtube,
            credit: item.credit,
            className: "hover-anim cursor-pointer",
            is_reserved: item.is_reserved,
            slug: item.slug,
          }
        })

        // this.events = sendData

        return sendData
      } catch (error) {
        api.handleError(error)
      }
    },
    async getList(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/event",
          params: { outlet_id },
        })

        const events: Event[] = data.map((item: any) => Event.fromJson(item))

        console.log("events", events)
        const sendData = events.map((item: any) => {
          // const slug = getEventSlug(item.name, item.event_date)
          return {
            id: item.id,
            img: item.imageUrl,
            title: item.name,
            date: item.event_date,
            label: item.event_date.format("ddd, DD MMM YYYY"),
            outlet: item.outlet_name,
            theme: item.outlet == BEACH_CLUB_OUTLET_ID ? "dark" : "light",
            watch_teaser: item.url,
            description: item.description,
            terms_and_condition: item.terms_and_condition,
            apple_music: item.apple_music,
            spotify: item.spotify,
            general_admission_url: item.generalAdmissionUrl,
            youtube: item.youtube,
            credit: item.credit,
            className: "hover-anim cursor-pointer",
            is_reserved: item.is_reserved,
            slug: item.slug,
          }
        })

        return sendData
      } catch (error) {
        api.handleError(error)
      }
    },
    async getEventDetail(slug: string, outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: `/api/v1/event/${slug}`,
          params: { outlet_id },
        })

        const event: Event = Event.fromJson(data)

        const sendData = {
          id: event.id,
          img: event.imagePublicUrl || event.imageUrl,
          credit_description: event.credit_description,
          title: event.name,
          date: event.event_date,
          label: moment(event.event_date).format("ddd DD MMMM YYYY"),
          outlet: event.outlet_name,
          theme: event.outlet == BEACH_CLUB_OUTLET_ID ? "dark" : "light",
          watch_teaser: event.url,
          description: event.description,
          terms_and_condition: event.terms_and_condition,
          apple_music: event.apple_music,
          spotify: event.spotify,
          general_admission_url: event.generalAdmissionUrl,
          general_admission_image_url: event.generalAdmissionImageUrl,
          youtube: event.youtube,
          credit: event.credit,
          className: "hover-anim cursor-pointer",
          is_reserved: event.is_reserved,
          button_link: event.button_link,
          button_name: event.button_name,
          button_sticky: event.button_sticky,
          meta: {
            title: data.meta_title,
            description: data.meta_description,
          },
        }
        return sendData
      } catch (error) {
        api.handleError(error)
      }
    },
    clickEvent(item: any) {
      this.selectedEvent = item
    },
  },
})
