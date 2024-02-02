import dayjs from "dayjs"
import moment, { Moment } from "moment"

import { Event } from "~/models/Event"

type EventDisplay = {
  img: string
  title: string
  event_date: Moment
}

type BandDisplay = {
  id: number
  name: string
  image_url: string
}

type ScheduleDisplay = {
  outlet_id: number
  date: string
  reservation_available: boolean
  walkin_available: boolean
  is_on_event: boolean
  is_reserved: boolean
  cover_image: string
  reservation_payment_type: number
  bands: BandDisplay[]
}

export const useReservation = defineStore("reservation", {
  state: () => ({
    events: <EventDisplay[]>[],
    schedule: <ScheduleDisplay[]>[],
    tables: [],
    selectedDate: {},
    selectedSection: {},
    selectedPackage: {},
  }),
  actions: {
    async getSchedule(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/relay/reservations/off-schedule",
          params: {
            outlet_id,
          },
        })
        this.schedule = data.map((item: any) => ({
          outlet_id: item.outlet_id,
          date: item.date,
          reservation_available: item.reservation_available,
          walkin_available: item.walkin_available,
          is_on_event: item.is_on_event,
          is_reserved: item.is_reserved,
          cover_image: item.cover_image,
          reservation_payment_type: item.reservation_payment_type,
          bands: item.bands,
        }))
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
