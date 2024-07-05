import moment from "moment"

interface RegisterFormType {
  fullname?: string
  email: string
  nationality?: {
    label?: string
    value?: string
    id?: number
  }
  mobileNumber: string
  date?: Date
  gender?: number
}

export const useAuth = defineStore("auth", {
  state: () => ({
    authenticated: <boolean>false,
    tempAccountId: <string>"",
    tempRegisterForm: <RegisterFormType>{},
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
        const errorMsg = error.response.data.data.message

        useNuxtApp().$toast["error"](`<b>${errorMsg}</b>`)

        // api.handleError(error)
      }
    },
    async setTempAccountId(email: string) {
      this.tempAccountId = email
    },
    async setTempRegisterForm(formData: any) {
      this.tempRegisterForm = formData
    },
    async clearTemp() {
      this.tempAccountId = ""
      this.tempRegisterForm = {}
    },
    async handleRegister(otp: string, otpType: string) {
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/auth/register",
          params: {
            name: this.tempRegisterForm.fullname,
            email: this.tempRegisterForm.email,
            phone: this.tempRegisterForm.mobileNumber,
            date_of_birth: moment(this.tempRegisterForm.date).format(
              "YYYY-MM-DD"
            ),
            nationality_id: this?.tempRegisterForm?.nationality?.id,
            confirmation_code: otp,
            otp_by: otpType,
            gender: this.tempRegisterForm.gender,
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
    async handleLogin(otp: string) {
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/auth/login",
          params: { email: this.tempAccountId, confirmation_code: otp },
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
