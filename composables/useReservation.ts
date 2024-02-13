import { Moment } from "moment"

import { TableMap } from "models/TableMap"
import { MapAction } from "@/utils/TableLayoutTypes"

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

type FormDisplay = {
  name: string
  mobileNumber: string
  email: string
  nationality: any
  message: string
}

type NationalityDisplay = {
  label: string
  value: string
  id: number
}

type SectionDisplay = {
  tableId: number
  coordinates: [number]
  shape: string
  status: number
  table: any
  action: number
  area?: string | null
  layout?: any | null
}

type PacakageDisplay = {
  id: number
  name: string
  price: number
  inclusions: [string]
  limit: any
  is_best_deal: boolean
}

export const useReservation = defineStore("reservation", {
  state: () => ({
    events: <EventDisplay[]>[],
    schedule: <ScheduleDisplay[]>[],
    tables: [],
    packages: <PacakageDisplay[]>[],
    selectedDate: <ScheduleDisplay>{},
    selectedSection: <SectionDisplay>{},
    selectedPackage: <PacakageDisplay>{},
    formData: <FormDisplay>{},
    currency: "IDR",
    nationality: <NationalityDisplay[]>[],
  }),
  persist: {
    storage: persistedState.sessionStorage,
  },
  getters: {
    dateActive: (state) => (state.selectedDate.date ? "active" : ""),
    sectionActive: (state) =>
      state.selectedSection.tableId ? "active table" : "",
    packageActive: (state) => (state.selectedPackage.id ? "active" : ""),
  },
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
    async getTable(outlet_id: number, date: string) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/relay/reservations/available-table",
          params: {
            outlet_id,
            date,
          },
        })

        this.tables = data.tables
      } catch (error) {
        api.handleError(error)
      }
    },
    async getNationality() {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/nationality",
        })

        this.nationality = data.map((item: any) => ({
          label: item.name,
          value: item.name,
          id: item.id,
        }))
      } catch (error) {
        api.handleError(error)
      }
    },
    async getPackage(outlet_id: number) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/table/package",
          params: {
            outlet_id,
          },
        })

        this.packages = data
      } catch (error) {
        api.handleError(error)
      }
    },
    submitForm(postData: FormDisplay) {
      this.formData = postData
    },
    async handleProceed(postData: any) {
      const api = useApi()

      try {
        const { data } = await api.post({
          url: "api/v1/relay/v2/reservations/create-multiple-table-reservation",
          params: { ...postData },
        })

        return data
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
    setCurrency(item: string) {
      this.currency = item
    },
  },
})
