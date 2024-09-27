import moment from "moment"
import { AccountInfoType, RegisterFormType } from "@/utils/types/Account"
import DeviceDetector from "device-detector-js"
import { platform } from "os"

export const useAuth = defineStore("auth", {
  state: () => ({
    accountInfo: <AccountInfoType>{},
    authenticated: <boolean>false,
  }),
  getters: {
    membershipExp: (state) => {
      const expDate = state.accountInfo.current_membership
      return moment(expDate?.expired_at).diff(moment(), "days")
    },
  },
  actions: {
    async handleAccountInfo() {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/profile",
        })

        this.accountInfo = data
      } catch (error: any) {
        const token = useCookie("authToken")

        console.log("error handle Account Info", error)
        if (error.response.status === 401) {
          token.value = null
          window.location.reload()
        } else api.handleError(error)
      }
    },
    async handleMyReservation(
      status: number | undefined,
      sort_by: string,
      page: number
    ) {
      const api = useApi()

      try {
        const res = await api.get({
          url: "/api/v1/reservation",
          params: {
            status,
            sort_by,
            page,
          },
        })

        console.log("res reservations", res)

        return res.response.data
      } catch (error: any) {
        console.log("error handle my reservation", error)
        // api.handleError(error)
        return error
      }
    },
    async handleMyReservationDetail(id: string) {
      const api = useApi()

      try {
        const res = await api.get({
          url: `/api/v1/reservation/view/${id}`,
        })

        return res.response.data.data
      } catch (error: any) {
        console.log("error", error)
        return error
        // api.handleError(error)
      }
    },
    async handleOtp(accountId: string) {
      const api = useApi()
      try {
        const { response } = await api.post({
          url: "/api/v1/auth/send-confirmation",
          params: { email: accountId },
        })

        return response.data.data
      } catch (error: any) {
        console.log("error", error)

        return error?.response?.data?.data
      }
    },
    async handleRegister(otpType: string, form: RegisterFormType) {
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/auth/register",
          params: {
            name: form.fullname,
            email: form.email,
            phone: form.mobileNumber,
            date_of_birth: moment(form.date).format("YYYY-MM-DD"),
            nationality_id: form.nationality?.id,
            otp_by: otpType,
            gender: form.gender,
          },
        })

        return data
      } catch (error: any) {
        console.log("error", error)

        if (error.response.status === 422) return error.response.data
        else return error.response.data.data
      }
    },
    async handleLogin(otp: string, accountId: string) {
      const deviceDetector = new DeviceDetector()
      const { client, device, os } = deviceDetector.parse(
        window.navigator.userAgent
      )

      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/auth/login",
          headers: {
            // prettier-ignore
            platform: client?.name + ' ' + os?.name + ', '  + client?.version + ' - '  + device?.type,
          },
          params: { email: accountId, confirmation_code: otp },
        })

        if (data.status === 200) {
          const token = useCookie<string | null>("authToken")
          token.value = data.token
          this.authenticated = true
        }

        return data
      } catch (error: any) {
        console.log("error", error)
        let errorMsg
        if (error.response.status === 500)
          errorMsg = error.response.data.message
        else errorMsg = error.response.data.data.message

        useNuxtApp().$toast["error"](`<b>${errorMsg}</b>`)
      }
    },
    async handleGoogleLogin(params: any) {
      const deviceDetector = new DeviceDetector()
      const { client, device, os } = deviceDetector.parse(
        window.navigator.userAgent
      )

      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/auth/login-google",
          headers: {
            // prettier-ignore
            platform: client?.name + ' ' + os?.name + ', '  + client?.version + ' - '  + device?.type,
          },
          params,
        })

        if (data.status === 200) {
          const token = useCookie<string | null>("authToken")
          token.value = data.token
          this.authenticated = true
        }

        return data
      } catch (error: any) {
        console.log("error", error)
        let errorMsg
        if (error.response.status === 500)
          errorMsg = error.response.data.message
        else errorMsg = error.response.data.data.message

        useNuxtApp().$toast["error"](`<b>${errorMsg}</b>`)

        return error.response
      }
    },
    async handleLogout() {
      const api = useApi()
      const token = useCookie<string | null>("authToken")
      this.authenticated = false
      token.value = null

      try {
        const { data } = await api.post({
          url: "/api/v1/auth/logout",
        })

        if (data.status === 200) {
          window.location.href = "/beach-club"
        }
      } catch (error: any) {
        console.log("error", error)
        window.location.href = "/beach-club"
      }
    },
    async handleUploadImage(file: any) {
      const api = useApi()
      let form_data = new FormData()
      form_data.append("image", file, "profile.jpg")

      try {
        const { data } = await api.post({
          url: "/api/v1/profile/upload-image",
          params: form_data,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })

        if (data.status === 200) {
          useNuxtApp().$toast["success"](`<b>${data.message}</b>`)
        }

        return data
      } catch (error: any) {
        console.log("error", error)
        const errorMsg = error?.response?.data?.data?.message
        useNuxtApp().$toast["error"](`<b>${errorMsg}</b>`)
      }
    },
    async handleEditProfile(formData: any) {
      const api = useApi()
      const { name, gender, email, mobileNumber, date, nationality } = formData

      try {
        const { data } = await api.post({
          url: "/api/v1/profile/edit",
          params: {
            name,
            gender,
            email,
            date_of_birth: moment(date).format("YYYY-MM-DD"),
            phone: mobileNumber,
            nationality_id: nationality?.id,
          },
        })

        return data
      } catch (error: any) {
        console.log("error", error)
        const errorMsg = error.response.data.data.message
        useNuxtApp().$toast["error"](
          `<b>${errorMsg}</b><br/><span>${error.response.data.data.code}</span>`
        )
        return error.response.data.data
      }
    },
    async getMyVoucher() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/voucher",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getMyVoucherPartner() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/voucher-partner",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getMyVoucherDetail(id: string, type: string) {
      let url
      if (type === "partner") url = `/api/v1/voucher-partner/view/${id}`
      else url = `/api/v1/voucher/view/${id}`
      const api = useApi()

      try {
        const { data } = await api.get({
          url,
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getVoucherPartner() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/voucher-partner/template",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getVoucherHistory() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/voucher/history",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async getVoucherPartnerHistory() {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/voucher-partner/history",
        })

        return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async handleRedeemVoucher(vouchers: any) {
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/voucher-partner/redeem",
          params: {
            voucher_partner_templates: vouchers,
          },
        })

        return data
      } catch (error: any) {
        api.handleError(error)
      }
    },
    async handleVoucherStatus(code: string) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/voucher/check",
          params: {
            code,
          },
        })

        return data
      } catch (error: any) {
        return error?.response?.data?.data
        // api.handleError(error)
      }
    },
    async handleVoucherPartnerStatus(code: string) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/voucher-partner/check",
          params: {
            code,
          },
        })

        return data
      } catch (error: any) {
        return error?.response?.data?.data
        // api.handleError(error)
      }
    },
  },
})
