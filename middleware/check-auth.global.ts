export default defineNuxtRouteMiddleware(async () => {
  const authApi = useAuth()
  const { authenticated, accountInfo } = storeToRefs(authApi)
  const token = useCookie("authToken")

  if (token.value) {
    authenticated.value = true
    if (!accountInfo?.value?.id) {
      await authApi.handleAccountInfo()
    }
  }
})
