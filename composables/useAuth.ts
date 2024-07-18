import moment from "moment"
import { AccountInfoType, RegisterFormType } from "@/utils/types/Account"

export const useAuth = defineStore("auth", {
  state: () => ({
    accountInfo: <AccountInfoType>{},
    authenticated: <boolean>false,
  }),
  actions: {
    async handleAccountInfo() {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/profile",
        })

        this.accountInfo = data.user
        // if (data?.user?.token) token.value = data.user.token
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

      console.log("status", status)
      try {
        const res = await api.get({
          url: "/api/v1/reservation",
          params: {
            status,
            sort_by,
            page,
          },
        })

        console.log("data my reservation", res.response.data)

        return res.response.data
      } catch (error: any) {
        console.log("error handle Account Info", error)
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

        // if (data.status === 200) {
        //   const token = useCookie<string | null>("authToken")
        //   token.value = data.token
        //   this.authenticated = true
        // }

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
    async handleUploadImage(file: any) {
      const api = useApi()
      let form_data = new FormData()
      form_data.append("image", file, "profile.jpg")

      form_data.forEach((el) => console.log("el =>>", el))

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
        useNuxtApp().$toast["error"](`<b>${errorMsg}</b>`)
      }
    },
  },
})
