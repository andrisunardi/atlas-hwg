import moment from "moment"

export const useAuth = defineStore("auth", {
  state: () => ({
    authenticated: <boolean>false,
  }),
  persist: {
    storage: persistedState.sessionStorage,
  },
  actions: {
    async handleOtp(accountId: string) {
      const api = useApi()
      try {
        const { response } = await api.post({
          url: "/api/v1/auth/send-confirmation",
          params: { email: accountId },
        })

        return response.status
      } catch (error: any) {
        // const errorMsg = error.response.data.data.message

        console.log("error", error)
        // useNuxtApp().$toast["error"](`<b>${errorMsg}</b>`)

        // api.handleError(error)
      }
    },
    async handleRegister(otp: string, otpType: string, form: RegisterFormType) {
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
            confirmation_code: otp,
            otp_by: otpType,
            gender: form.gender,
          },
        })

        if (data.status === 200) {
          const token = useCookie<string | null>("authToken")
          token.value = data.token
          this.authenticated = true
        }

        return data
      } catch (error: any) {
        console.log("error", error)
        const errorMsg = error.response.data.data.message
        useNuxtApp().$toast["error"](`<b>${errorMsg}</b>`)
      }
    },
    async handleLogin(otp: string, accountId: string) {
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/auth/login",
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
        const errorMsg = error.response.data.data.message
        useNuxtApp().$toast["error"](`<b>${errorMsg}</b>`)
      }
    },
    async handleLogout() {
      const token = useCookie<string | null>("authToken")
      this.authenticated = false
      token.value = null

      window.location.href = "/beach-club"
    },
  },
})
