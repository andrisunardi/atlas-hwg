export const useAuth = defineStore("auth", {
  state: () => ({
    authenticated: <boolean>false,
    tempAccountId: <string>"",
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
      const router = useRouter()
      const token = useCookie<string | null>("authToken")
      this.authenticated = false
      token.value = null

      window.location.reload()
    },
  },
})
