// middleware/auth.ts
export default defineNuxtRouteMiddleware((to, from) => {
  const authApi = useAuth()
  const { authenticated } = storeToRefs(authApi)
  const token = useCookie("authToken")

  if (token.value) {
    authenticated.value = true
    if (!authApi?.accountInfo?.id) {
      authApi.handleAccountInfo()
    }
  }
})
