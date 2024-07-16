import Axios from "axios"

export default defineNuxtRouteMiddleware(async () => {
  const axios = Axios

  const authApi = useAuth()
  const { authenticated } = storeToRefs(authApi)
  const token = useCookie("authToken")

  if (token.value) {
    axios.defaults.headers.common[
      "Authorization"
    ] = `Bearer ${decodeURIComponent(token.value)}`
    authenticated.value = true
    if (!authApi?.accountInfo?.id) {
      await authApi.handleAccountInfo()
    }
  }
})
