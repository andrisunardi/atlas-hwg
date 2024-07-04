// middleware/auth.ts
export default defineNuxtRouteMiddleware((to, from) => {
  const { authenticated } = storeToRefs(useAuth()) // make authenticated state reactive
  const token = useCookie("authToken") // get token from cookies

  if (token.value) {
    // check if value exists
    authenticated.value = true // update the state to authenticated
    if (to.meta.layout === "login") return navigateTo("/account/my-reservation")
  }

  // if token doesn't exist redirect to log in
  if (!token.value && to.meta.layout !== "login")
    return navigateTo("/account/login")
})
