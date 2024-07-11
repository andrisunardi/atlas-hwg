export const usePage = defineStore("page", {
  state: () => ({
    outlet_id: <number>BEACH_CLUB_OUTLET_ID,
    page: {},
  }),
  getters: {
    isBeachClub: () => {
      const router = useRoute()
      const isBeachClub = router.path.includes("beach-club")

      return isBeachClub
    },
    isSuperClub: () => {
      const router = useRoute()
      const isSuperClub = router.path.includes("super-club")

      return isSuperClub
    },
    getOutletId: () => {
      const router = useRoute()
      const isSuperClub = router.path.includes("super-club")
      const outlet_id = isSuperClub
        ? NIGHT_CLUB_OUTLET_ID
        : BEACH_CLUB_OUTLET_ID

      return outlet_id
    },
  },
  actions: {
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
    async getMembershipList() {
      // /api/v1/membership/package
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/membership/package",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getMembershipBenefits() {
      // /api/v1/membership/benefit
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/membership/benefit",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getMembershipPrice() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/membership/price",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
