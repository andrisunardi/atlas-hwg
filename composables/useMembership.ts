import {
  MemberhsipDurationType,
  MembershipSelectType,
} from "@/utils/types/Membership"

export const useMembership = defineStore("membership", {
  state: () => ({
    tempSelectMembership: <MembershipSelectType>{},
    tempSelectDuration: <MemberhsipDurationType>{},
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
    async getSubscribedMembership() {
      // /api/v1/membership/package
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/membership",
        })

        return data
      } catch (error: any) {
        return error.response.data.data
        // api.handleError(error)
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
    async handleSubscribeSubmit(
      membership_package_id: number,
      duration: number
    ) {
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/membership/subscribe",
          params: {
            membership_package_id,
            duration,
          },
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async handleSuccessPayment(id: string) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/membership/payment",
          params: {
            id,
          },
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async handleStatusPayment(id: string) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: `/api/v1/reservation/payment-status/${id}`,
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
