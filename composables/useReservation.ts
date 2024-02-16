import {
  FormDisplay,
  NationalityDisplay,
  PacakageDisplay,
  ScheduleDisplay,
  SectionDisplay,
} from "~~/utils/types/Reservation"

import BEACH_CLUB_LAYOUT from "@/utils/layout/beach-club"
import SUPER_CLUB_LAYOUT from "@/utils/layout/super-club"
import {
  BEACH_CLUB_SECTION_LIST,
  SUPER_CLUB_SECTION_LIST,
} from "@/utils/Constants"

export const useReservation = defineStore("reservation", {
  state: () => ({
    schedule: <ScheduleDisplay[]>[],
    tables: [],
    packages: <PacakageDisplay[]>[],
    selectedDate: <ScheduleDisplay>{},
    selectedSection: <SectionDisplay>{},
    selectedPackage: <PacakageDisplay>{},
    formData: <FormDisplay>{},
    currency: <string>"IDR",
    nationality: <NationalityDisplay[]>[],
  }),
  persist: {
    storage: persistedState.localStorage,
  },
  getters: {
    dateActive: (state) => (state.selectedDate.date ? "active" : ""),
    sectionActive: (state) =>
      state.selectedSection.tableId ? "active table" : "",
    packageActive: (state) => (state.selectedPackage.id ? "active" : ""),
    getLayout: () => {
      const outlet_id = useCookie<number>("outlet_id")
      if (outlet_id.value === NIGHT_CLUB_OUTLET_ID)
        return { layout: SUPER_CLUB_LAYOUT, listTab: SUPER_CLUB_SECTION_LIST }

      return { layout: BEACH_CLUB_LAYOUT, listTab: BEACH_CLUB_SECTION_LIST }
    },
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
      console.log("click date", item)
      this.selectedDate = item
    },
    async clickDateFromEvent(outlet_id: number, date: string) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/relay/reservations/off-schedule",
          params: {
            outlet_id,
          },
        })

        const getEvent = await data.find(
          (x: ScheduleDisplay) => x.date === date
        )

        return getEvent
      } catch (error) {
        api.handleError(error)
      }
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
