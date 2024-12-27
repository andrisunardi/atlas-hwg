export const usePage = defineStore("page", {
  state: () => ({
    outlet_id: <number | null>null,
    toast: {},
  }),
  getters: {
    isBeachClub: () => {
      const router = useRoute()
      const isBeachClub = computed(() => router.path.includes("beach-club"))

      return isBeachClub.value
    },
    isSuperClub: () => {
      const router = useRoute()
      const isSuperClub = computed(() => router.path.includes("super-club"))

      return isSuperClub.value
    },
    getOutletId: () => {
      const router = useRoute()
      const isSuperClub = computed(() => router.path.includes("super-club"))

      return isSuperClub.value ? NIGHT_CLUB_OUTLET_ID : BEACH_CLUB_OUTLET_ID
    },
  },
  actions: {
    async handleToast(status: string, message: string) {
      // normal show toast
      useNuxtApp()?.$toast[status](message)
    },
    async handleSendToast(status: string, message: string) {
      // this function when you want to show toast after redirect to another page. example after success login
      this.toast = { status, message }
    },
    async getPage(outlet_id: number | undefined, slug: string) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/page",
          params: {
            outlet_id: outlet_id,
            slug: slug,
          },
        })

        return data
      } catch (error) {
        console.log("error", error)
        api.handleError(error)
      }
    },
    async getDocument(slug: string) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/document",
          params: {
            slug: slug,
          },
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getPartnership(outlet_id: number) {
      // /api/v1/partnership
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/partnership",
          params: {
            outlet_id: outlet_id,
          },
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getMarquee() {
      // https://dev-panelcustomer-atlas.holywings.id/api/v1/marquee
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/marquee",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
