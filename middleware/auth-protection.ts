// middleware/auth.ts
export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie("authToken") // get token from cookies

  console.log("to", to)
  // if token exist
  if (token.value && to.meta.layout === "login")
    return navigateTo("/account/my-reservation")

  // if token doesn't exist redirect to log in
  if (!token.value && to.name === "account") return navigateTo("/account/login")
})
