import moment from "moment-timezone"

import type {
  FormDisplay,
  NationalityDisplay,
  PacakageDisplay,
  ScheduleDisplay,
  SectionDisplay,
  SpotDisplay,
  SectionList,
  TableCard,
  SectionPrice,
} from "~~/utils/types/Reservation"

// import BEACH_CLUB_LAYOUT from "@/utils/layout/beach-club-unused"
// import SUPER_CLUB_LAYOUT from "@/utils/layout/super-club-unused"
import BEACH_CLUB_TABLE from "@/utils/layout/beach-club-table"
import SUPER_CLUB_TABLE from "@/utils/layout/super-club-table"

import BEACH_CLUB_NYE from "@/utils/layout/beach-club-nye-table"
import BEACH_CLUB_JORJA from "@/utils/layout/beach-club-jorja-table"

export const useReservation = defineStore("reservation", {
  state: () => ({
    fullscreen: <boolean>false,
    reservation_id: <number | null>null,
    schedule: <ScheduleDisplay[]>[],
    calendar: <any>[],
    tables: [],
    tablesCard: <TableCard[]>[],
    tableSection: <SectionList[]>[],
    packages: <PacakageDisplay[]>[],
    selectedDate: <ScheduleDisplay>{},
    selectedSection: <SectionDisplay>{},
    selectedSpot: <SpotDisplay>{},
    selectedTime: <SectionPrice>{},
    selectedPackage: <PacakageDisplay>{},
    paymentInfo: {},
    formData: <FormDisplay>{},
    currency: <string>"IDR",
    nationality: <NationalityDisplay[]>[],
    counterMessage: <string>"",
    timer: {
      active: false,
      value: 6 * 60,
    },
  }),
  persist: {
    storage: persistedState.sessionStorage,
  },
  getters: {
    dateActive: (state) => (state?.selectedDate?.date ? "active" : ""),
    sectionActive: (state) =>
      state?.selectedSection?.id ? "active table" : "",
    packageActive: (state) => (state?.selectedPackage?.id ? "active" : ""),
    getLayout: (state) => {
      const router = useRoute()
      const isSuperClub = router.path.includes("super-club")

      const specialEventAbc = [
        { date: "2024-12-31", table: BEACH_CLUB_NYE, outlet: "beach-club" },
        { date: "2024-10-18", table: BEACH_CLUB_JORJA, outlet: "beach-club" },
      ]

      const tableLayout = isSuperClub
        ? SUPER_CLUB_TABLE
        : specialEventAbc.find((x) => x.date === state.selectedDate.date)
            ?.table || BEACH_CLUB_TABLE

      return {
        // layout,
        tableLayout,
        listTab: state.tableSection,
      }
    },
    isNotEmpty: (state) => {
      const { selectedDate, selectedSection, selectedPackage } = state

      if (selectedDate.date || selectedSection.id || selectedPackage.id)
        return true
      return false
    },
    formattedTime: (state) => {
      //prettier-ignore
      const minutes = String(Math.floor(state.timer.value / 60)).padStart(2, "0")
      const seconds = String(state.timer.value % 60).padStart(2, "0")
      return `${minutes}:${seconds}`
    },
  },
  actions: {
    async getSchedule(outlet_id: number) {
      const api = useApi()
      try {
        const { data, response } = await api.get({
          url: "/api/v1/reservation/calendar",
          params: {
            outlet_id,
          },
        })

        console.log("outlet_id inside", outlet_id)
        console.log("response scheduled", response)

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
          event: item.event,
        }))
      } catch (error) {
        console.log("error schecduls", error)
        api.handleError(error)
      }
    },
    async getCalendar(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/calendar",
          params: {
            outlet_id,
          },
        })

        this.calendar = data.map((item: any) => ({
          outlet_id: outlet_id,
          date: item.date,
          status: item.status,
          cover_image: item?.event?.image_url,
          event: item.event,
        }))
      } catch (error) {
        api.handleError(error)
      }
    },
    async getTableSection(outlet_id?: number, date?: string) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/table/section",
          params: {
            outlet_id,
            date,
          },
        })

        if (data) {
          const getSectionList = data.map((item: any) => ({
            value: item.id,
            text: item.name,
          }))

          let sectionList = [...getSectionList]
          if (outlet_id === BEACH_CLUB_OUTLET_ID) {
            sectionList.unshift({ value: 0, text: "All Section" })
          }

          this.tableSection = sectionList
          return sectionList
        }
      } catch (error) {
        api.handleError(error)
      }
    },
    async getTableCardList(
      outlet_id: number,
      section_id: number,
      date: string
    ) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/table/category",
          params: {
            outlet_id,
            section_id: section_id !== 0 ? section_id : undefined,
            date,
          },
        })

        this.tablesCard = data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getTableMapList(
      outlet_id: number,
      date: string,
      table_category_id?: number | undefined,
      table_section_id?: number | undefined
    ) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/table",
          params: {
            outlet_id,
            date,
            table_category_id,
            table_section_id,
          },
        })

        this.tables = data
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
    async getTableView(id: number, date: string) {
      // /api/v1/table/view/
      const api = useApi()

      try {
        const { data } = await api.get({
          url: `/api/v1/table/view/${id}`,
          params: {
            date,
          },
        })

        return data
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
          url: "/api/v1/reservation/create",
          params: { ...postData },
          customError: true,
        })

        return data
      } catch (error: any) {
        const toast = useNuxtApp()?.$toast

        if (error.status === 422) {
          const listVar = [
            "name",
            "email",
            "phone",
            "date",
            "outlet_id",
            "tables",
            "date_of_birth",
            "package_id",
            "nationality_id",
            "eta",
            "notes",
          ]

          const listErr: string[] = [] // Explicitly typing for better clarity

          listVar.forEach((item) => {
            if (error[item]) {
              error[item].forEach((msg: string) => {
                listErr.push(msg)
              })
            }
          })

          const message =
            error?.data?.message ?? error?.message ?? "Failed to fetch data."

          if (error.status !== 404)
            toast.error(
              `<b>${message}</b> ${listErr.map(
                (item) => `<br/><span>${item}</span>`
              )}`
            )
        } else {
          api.handleError(error)
        }
      }
    },
    async handleVerifyPayment(id: number) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: `/api/v1/reservation/payment-status/${id}`,
        })

        return data
      } catch (error: any) {
        api.handleError(error)
      }
    },
    async clickDateFromEvent(outlet_id: number, date: string) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/reservation/calendar",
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
    async getReservationSuccess(reservation_id: any) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/reservation/detail",
          params: {
            reservation_id,
          },
        })

        return data
      } catch (error: any) {
        return error
      }
    },
    async clickEventTracker(id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: `/api/v1/event/${id}`,
        })
      } catch (error) {
        api.handleError(error)
      }
    },
    async getCounterMessage(
      date: string,
      outlet_id: number,
      table_price_group_id: number,
      table_id: number
    ) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/reservation/counter",
          params: {
            date,
            outlet_id,
            table_price_group_id,
            table_id,
          },
        })

        this.counterMessage = data.message
        return data
      } catch (error: any) {
        return error
      }
    },
    setTimer(value: any) {
      this.timer = value
    },
    setOutletState(value?: number) {
      const router = useRoute()
      const isSuperClub = computed(() => router.path.includes("super-club"))
      const getOutletId = isSuperClub.value
        ? NIGHT_CLUB_OUTLET_ID
        : BEACH_CLUB_OUTLET_ID

      const outlet_id = value || getOutletId

      this.reservation_id = outlet_id
    },
    clickDate(item: any) {
      this.selectedDate = item
      this.setOutletState()
    },
    clickSection(item: any) {
      this.selectedSection = item
      this.setOutletState()
    },
    clickSpot(item: any) {
      this.selectedSpot = item
      this.setOutletState()
    },
    clickTime(item: any) {
      this.selectedTime = item
      this.setOutletState()
    },
    clickPackage(item: any) {
      this.selectedPackage = item
      this.setOutletState()
    },
    tablesCardFromLanding(item: any) {
      this.tablesCard = item
      this.setOutletState()
    },
    savePaymentInfo(item: any) {
      this.paymentInfo = item
    },
    setCurrency(item: string) {
      this.currency = item
    },
    async updatePrice() {
      if (this.selectedSpot.id) {
        const getSelectedTime = this.selectedTime

        const getDate = this.selectedDate.date
          ? moment(this.selectedDate.date).format("YYYY-MM-DD")
          : moment().format("YYYY-MM-DD")

        const getUpdatePrice = await this.getTableView(
          this.selectedSpot.id,
          getDate
        )

        const getSpecificPrice = getUpdatePrice.prices.find(
          (x: any) => x.id === getSelectedTime.id
        )

        if (getSelectedTime.price !== getSpecificPrice.price) {
          this.clickTime(getSpecificPrice)
          useNuxtApp()?.$toast["warning"](
            `<b>The price in your cart has been updated due to recent changes.</b>`
          )
        }
      }
    },
    async resetFullscreen() {
      function closeFullscreen(element: any) {
        if (element.exitFullscreen) element.exitFullscreen()
        else if (element.webkitExitFullscreen)
          element.webkitExitFullscreen() /* Safari */
        else if (element.msExitFullscreen) element.msExitFullscreen() /* IE11 */
      }
      this.fullscreen = false
      closeFullscreen(document)
    },
    async fullscreenMode() {
      function requestFullScreen(element: any) {
        if (element.requestFullscreen) element.requestFullscreen()
        else if (element.mozRequestFullScreen)
          element.mozRequestFullScreen() // Firefox
        else if (element.webkitRequestFullscreen)
          element.webkitRequestFullscreen() // Chrome, Safari and Opera
        else if (element.msRequestFullscreen) element.msRequestFullscreen() // IE/Edge
      }

      function closeFullscreen(element: any) {
        if (element.exitFullscreen) element.exitFullscreen()
        else if (element.webkitExitFullscreen)
          element.webkitExitFullscreen() /* Safari */
        else if (element.msExitFullscreen) element.msExitFullscreen() /* IE11 */
      }

      if (this.fullscreen) {
        if (screen.orientation && screen.orientation.unlock) {
          closeFullscreen(document)
          this.fullscreen = false
          screen.orientation.unlock().catch(function (error) {
            console.error("Orientation unlock failed:", error)
          })
        }
      } else {
        if (screen.orientation && screen.orientation.lock) {
          requestFullScreen(document.documentElement)
          this.fullscreen = true
          screen.orientation.lock("landscape").catch(function (error) {
            console.error("Orientation lock failed:", error)
          })
        }
      }
    },
  },
})
