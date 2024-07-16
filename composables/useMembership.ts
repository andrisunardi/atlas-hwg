export const useMembership = defineStore("membership", {
  state: () => ({
    tempSelectMembership: <MembershipSelectType>{},
    tempSelectDuration: {},
    membershipTypeList: [
      { id: 1, code: "AP", name: "Atlantis Package" },
      { id: 2, code: "PP", name: "Poseidon Package" },
    ],
  }),
  persist: {
    storage: persistedState.sessionStorage,
  },
  actions: {
    async handleSelectMembership(val: any) {
      this.tempSelectMembership = val
    },
    async handleSelectDuration(val: any) {
      this.tempSelectDuration = val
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
    async getMembershipDuration(membership_package_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/membership/duration-price",
          params: {
            membership_package_id,
          },
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
