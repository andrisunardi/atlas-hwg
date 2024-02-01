import dayjs from "dayjs"
import moment, { Moment } from "moment"

import { Event } from "~/models/Event"

type EventDisplay = {
  img: string
  title: string
  event_date: Moment
}

export const useReservation = defineStore("reservation", {
  state: () => ({
    events: <EventDisplay[]>[],
    tables: [],
    selectedDate: {},
    selectedSection: {},
    selectedPackage: {},
  }),
  actions: {
    async getEventList() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/relay/whats-ons/events/hot",
        })
        const events: Event[] = data.map((item: any) => Event.fromJson(item))
        const limitedEvents = events.slice(0, 4)

        this.events = limitedEvents.map((item) => {
          return {
            img: item.imageUrl,
            title: item.name,
            event_date: item.event_date,
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
    async getTable() {
      const api = useApi()

      const date = dayjs().format("YYYY-MM-DD")
      const time = dayjs().format("HH:MM")

      try {
        const { data } = await api.get({
          url: "/api/v1/relay/reservations/available-table",
          params: {
            outlet_id: 76,
            time,
            date,
          },
        })

        this.tables = data.tables
      } catch (error) {
        api.handleError(error)
      }
    },
    clickDate(item: any) {
      this.selectedDate = item
    },
    clickSection(item: any) {
      this.selectedSection = item
    },
    clickPackage(item: any) {
      this.selectedPackage = item
    },
  },
})
