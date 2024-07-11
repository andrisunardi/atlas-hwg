export default defineNuxtRouteMiddleware(async () => {
  const authApi = useAuth()
  const { authenticated } = storeToRefs(authApi)
  const token = useCookie("authToken")

  if (token.value) {
    authenticated.value = true
    if (!authApi?.accountInfo?.id) {
      await authApi.handleAccountInfo()
    }
  }
})
